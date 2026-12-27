import { Platform } from 'react-native';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import { RecordedAudioPayload } from '../types';

/**
 * MƏXFİLİK PRİNSİPİ:
 * - Web-də audio yalnız RAM-da Blob kimi saxlanılır, base64-ə çevrilən kimi buraxılır.
 * - Mobil cihazda (iOS/Android) müvəqqəti fayl oxunan kimi dərhal SİLİNİR (deleteAsync).
 * Heç bir səs yazısı serverdə və ya cihazda saxlanılmır.
 */

let nativeRecording: Audio.Recording | null = null;
let webMediaRecorder: MediaRecorder | null = null;
let webStream: MediaStream | null = null;
let webChunks: Blob[] = [];
let recordingStartedAt = 0;

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Səs məlumatını oxumaq alınmadı.'));
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.readAsDataURL(blob);
  });
}

function stopWebStreamTracks(): void {
  if (webStream) {
    webStream.getTracks().forEach((track) => track.stop());
    webStream = null;
  }
}

export async function startAudioRecording(): Promise<void> {
  recordingStartedAt = Date.now();

  if (Platform.OS === 'web') {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Bu brauzer mikrofon yazısını dəstəkləmir.');
    }

    webStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });

    webChunks = [];
    const preferredMime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm';

    webMediaRecorder = new MediaRecorder(webStream, { mimeType: preferredMime });
    webMediaRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        webChunks.push(event.data);
      }
    };
    webMediaRecorder.start();
    return;
  }

  // Mobil (iOS / Android)
  const permission = await Audio.requestPermissionsAsync();
  if (!permission.granted) {
    throw new Error('Mikrofon icazəsi verilmədi. Zəhmət olmasa parametrlərdən icazə verin.');
  }

  await Audio.setAudioModeAsync({
    allowsRecordingIOS: true,
    playsInSilentModeIOS: true,
  });

  const { recording } = await Audio.Recording.createAsync(
    Audio.RecordingOptionsPresets.HIGH_QUALITY
  );
  nativeRecording = recording;
}

export async function stopAudioRecording(): Promise<RecordedAudioPayload> {
  const durationMs = Math.max(0, Date.now() - recordingStartedAt);

  if (Platform.OS === 'web') {
    return new Promise((resolve, reject) => {
      if (!webMediaRecorder) {
        stopWebStreamTracks();
        reject(new Error('Aktiv səs yazısı tapılmadı.'));
        return;
      }

      const recorder = webMediaRecorder;
      webMediaRecorder = null;

      recorder.onstop = async () => {
        try {
          const mimeType = recorder.mimeType || 'audio/webm';
          const blob = new Blob(webChunks, { type: mimeType });
          // RAM-dan dərhal təmizləyirik
          webChunks = [];
          stopWebStreamTracks();

          const base64 = await blobToBase64(blob);
          resolve({
            base64,
            encoding: 'WEBM_OPUS',
            sampleRateHertz: 48000,
            durationMs,
          });
        } catch (err) {
          stopWebStreamTracks();
          webChunks = [];
          reject(err);
        }
      };

      recorder.stop();
    });
  }

  // Mobil (iOS / Android)
  if (!nativeRecording) {
    throw new Error('Aktiv səs yazısı tapılmadı.');
  }

  const recording = nativeRecording;
  nativeRecording = null;

  await recording.stopAndUnloadAsync();
  await Audio.setAudioModeAsync({ allowsRecordingIOS: false });

  const uri = recording.getURI();
  if (!uri) {
    throw new Error('Səs faylı yaradıla bilmədi.');
  }

  try {
    const base64 = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    return {
      base64,
      encoding: 'AMR_WB',
      sampleRateHertz: 16000,
      durationMs,
    };
  } finally {
    // MƏXFİLİK: Müvəqqəti audio faylı oxunan kimi cihazdan tamamilə silinir
    try {
      await FileSystem.deleteAsync(uri, { idempotent: true });
    } catch {
      // Silinmə xətasını uduruq ki, əsas axın pozulmasın
    }
  }
}

export async function cancelAudioRecording(): Promise<void> {
  if (Platform.OS === 'web') {
    if (webMediaRecorder && webMediaRecorder.state !== 'inactive') {
      webMediaRecorder.stop();
    }
    webMediaRecorder = null;
    webChunks = [];
    stopWebStreamTracks();
    return;
  }

  if (nativeRecording) {
    try {
      const uri = nativeRecording.getURI();
      await nativeRecording.stopAndUnloadAsync();
      if (uri) {
        await FileSystem.deleteAsync(uri, { idempotent: true });
      }
    } catch {
      // Boş buraxırıq
    }
    nativeRecording = null;
  }
}
