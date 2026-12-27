// Çətinlik səviyyələri
export type DifficultyLevel = 'asan' | 'orta' | 'cetin';

// Tətbiqin əsas ekranları
export type AppScreen = 'home' | 'topics' | 'dialogue' | 'summary';

// Dialoq addımı (bir sual-cavab dövrəsi)
export interface DialogueStep {
  id: string;
  /** Tətbiqin şagirdə yavaş tempdə səsləndirdiyi sual və ya cümlə */
  promptText: string;
  /** Şagirdə kömək edən qısa ipucu */
  hint: string;
  /** Nümunə doğru cavablar (səhv/uyğunluq analizi üçün) */
  expectedResponses: string[];
  /** Uyğun gəlmədikdə yumşaq şəkildə deyiləcək əsas doğru variant */
  suggestedCorrection: string;
  /** Cavabda görünməsi faydalı olan açar sözlər */
  keywords: string[];
}

// Dialoq mövzusu
export interface DialogueTopic {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  level: DifficultyLevel;
  steps: DialogueStep[];
}

// Danışıq analizinin nəticəsi
export type FeedbackStatus = 'great' | 'good' | 'try_again';

export interface SpeechEvaluation {
  spokenText: string;
  correctedText: string;
  hasMistake: boolean;
  similarityScore: number; // 0 - 100
  status: FeedbackStatus;
  encouragement: string;
  starsEarned: number;
  tips: string[];
}

// Sessiya ərzində tamamlanmış addım qeydi (yalnız RAM-da saxlanılır!)
export interface AttemptRecord {
  stepId: string;
  promptText: string;
  spokenText: string;
  correctedText: string;
  status: FeedbackStatus;
  starsEarned: number;
}

// Audio yazısı nəticəsi (yalnız real-time emal üçün RAM-da)
export interface RecordedAudioPayload {
  base64: string;
  encoding: 'WEBM_OPUS' | 'OGG_OPUS' | 'AMR_WB' | 'LINEAR16' | 'MP3';
  sampleRateHertz?: number;
  durationMs: number;
}
