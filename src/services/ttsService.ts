import { Platform } from 'react-native';
import { Audio } from 'expo-av';
import * as Speech from 'expo-speech';

const TTS_ENDPOINT = 'https://texttospeech.googleapis.com/v1/text:synthesize';

function getTtsApiKey(): string {
  return process.env.EXPO_PUBLIC_GOOGLE_CLOUD_TTS_API_KEY?.trim() || '';
}

function getPreferredVoiceName(): string | undefined {
  const voice = process.env.EXPO_PUBLIC_GOOGLE_TTS_VOICE_NAME?.trim();
  return voice ? voice : undefined;
}

let activeWebAudio: HTMLAudioElement | null = null;
let activeNativeSound: Audio.Sound | null = null;

export async function stopSpeaking(): Promise<void> {
  if (activeWebAudio) {
    activeWebAudio.pause();
    activeWebAudio.src = '';
    activeWebAudio = null;
  }

  if (activeNativeSound) {
    try {
      await activeNativeSound.stopAsync();
      await activeNativeSound.unloadAsync();
    } catch {
      // Boş buraxırıq
    }
    activeNativeSound = null;
  }

  try {
    Speech.stop();
  } catch {
    // Boş buraxırıq
  }
}

function playBase64AudioOnWeb(base64Mp3: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const audio = new window.Audio(`data:audio/mp3;base64,${base64Mp3}`);
    activeWebAudio = audio;

    audio.onended = () => {
      activeWebAudio = null;
      resolve();
    };
    audio.onerror = () => {
      activeWebAudio = null;
      reject(new Error('Səs səsləndirilə bilmədi.'));
    };

    audio.play().catch((err) => {
      activeWebAudio = null;
      reject(err);
    });
  });
}

async function playBase64AudioOnNative(base64Mp3: string): Promise<void> {
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    playsInSilentModeIOS: true,
  });

  const { sound } = await Audio.Sound.createAsync(
    { uri: `data:audio/mp3;base64,${base64Mp3}` },
    { shouldPlay: true }
  );
  activeNativeSound = sound;

  await new Promise<void>((resolve) => {
    sound.setOnPlaybackStatusUpdate((status) => {
      if (!status.isLoaded || status.didJustFinish) {
        resolve();
      }
    });
  });

  await sound.unloadAsync();
  activeNativeSound = null;
}

function fallbackDeviceSpeak(text: string, speakingRate: number): Promise<void> {
  return new Promise((resolve) => {
    Speech.speak(text, {
      language: 'az-AZ',
      rate: Math.max(0.65, Math.min(0.95, speakingRate)),
      pitch: 1.05,
      onDone: resolve,
      onStopped: resolve,
      onError: () => resolve(),
    });
  });
}

/**
 * Mətni yavaş, aydın və uşaq üçün mehriban tonla səsləndirir.
 * Əvvəlcə Google Cloud Text-to-Speech API (az-AZ) istifadə olunur.
 * Açar qurulmayıbsa və ya az-AZ səsi Preview mərhələsində xəta verərsə,
 * tətbiq dayanmır — avtomatik olaraq cihazın/brauzerin Speech mühərrikinə keçir.
 */
export async function speakAzerbaijani(
  text: string,
  speakingRate = 0.78
): Promise<void> {
  const cleanText = text.trim();
  if (!cleanText) return;

  await stopSpeaking();

  const apiKey = getTtsApiKey();
  if (!apiKey || apiKey.includes('BURAYA_')) {
    await fallbackDeviceSpeak(cleanText, speakingRate);
    return;
  }

  try {
    const voiceName = getPreferredVoiceName();
    const requestBody = {
      input: { text: cleanText },
      voice: {
        languageCode: 'az-AZ',
        ...(voiceName ? { name: voiceName } : {}),
      },
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: Math.max(0.65, Math.min(0.95, speakingRate)),
        pitch: 1.5, // Uşaq üçün daha yumşaq və mehriban ton
      },
    };

    const response = await fetch(`${TTS_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      await fallbackDeviceSpeak(cleanText, speakingRate);
      return;
    }

    const data = await response.json();
    const audioContent: string | undefined = data?.audioContent;

    if (!audioContent) {
      await fallbackDeviceSpeak(cleanText, speakingRate);
      return;
    }

    if (Platform.OS === 'web') {
      await playBase64AudioOnWeb(audioContent);
    } else {
      await playBase64AudioOnNative(audioContent);
    }
  } catch {
    await fallbackDeviceSpeak(cleanText, speakingRate);
  }
}

/**
 * Dialoq cavabından sonra 3 addımlı səsli geri əlaqə verir:
 * 1) Uşağın dediyini yavaş və aydın təkrar edir
 * 2) Səhv varsa düzgün variantı deyir
 * 3) Qısa motivasiya təşviqi səsləndirir
 */
export async function speakFeedbackSequence(params: {
  spokenText: string;
  correctedText: string;
  hasMistake: boolean;
  encouragement: string;
  speakingRate: number;
}): Promise<void> {
  const parts: string[] = [];

  if (params.spokenText) {
    parts.push(`Sən dedin: ${params.spokenText}.`);
  }

  if (params.hasMistake && params.correctedText) {
    parts.push(`Daha düzgün variantı belədir: ${params.correctedText}.`);
  }

  parts.push(params.encouragement);

  await speakAzerbaijani(parts.join(' '), Math.max(0.7, params.speakingRate - 0.04));
}
