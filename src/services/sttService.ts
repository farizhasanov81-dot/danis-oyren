import { RecordedAudioPayload } from '../types';

const STT_ENDPOINT = 'https://speech.googleapis.com/v1/speech:recognize';

function getSttApiKey(): string {
  return process.env.EXPO_PUBLIC_GOOGLE_CLOUD_STT_API_KEY?.trim() || '';
}

export function isInternetOnline(): boolean {
  if (typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean') {
    return navigator.onLine;
  }
  return true;
}

/**
 * Google Cloud Speech-to-Text API (az-AZ) ilə real-time səs tanıma.
 * Audio məlumatı yalnız bu POST sorğusu ərzində göndərilir və heç yerdə saxlanılmır.
 */
export async function transcribeAzerbaijaniAudio(
  payload: RecordedAudioPayload
): Promise<string> {
  if (!isInternetOnline()) {
    throw new Error('İnternet bağlantısı yoxdur. Zəhmət olmasa internetə qoşulun.');
  }

  const apiKey = getSttApiKey();
  if (!apiKey || apiKey.includes('BURAYA_')) {
    throw new Error(
      'Google Cloud Speech-to-Text API açarı .env faylında qurulmayıb. README.md təlimatına baxın.'
    );
  }

  if (!payload.base64) {
    return '';
  }

  const body = {
    config: {
      encoding: payload.encoding,
      ...(payload.sampleRateHertz ? { sampleRateHertz: payload.sampleRateHertz } : {}),
      languageCode: 'az-AZ',
      enableAutomaticPunctuation: true,
      maxAlternatives: 1,
    },
    audio: {
      content: payload.base64,
    },
  };

  const response = await fetch(`${STT_ENDPOINT}?key=${encodeURIComponent(apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(
      `Səs tanıma xidməti cavab vermədi (${response.status}). API açarını və interneti yoxlayın. ${errText ? 'Detal: ' + errText.slice(0, 120) : ''}`
    );
  }

  const data = await response.json();
  const transcript: string =
    data?.results
      ?.map((item: any) => item?.alternatives?.[0]?.transcript || '')
      .join(' ')
      .trim() || '';

  return transcript;
}
