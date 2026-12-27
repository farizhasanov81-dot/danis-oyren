import { DialogueStep, FeedbackStatus, SpeechEvaluation } from '../types';
import { getEncouragementMessage } from './encouragement';

/**
 * Azərbaycan mətnini müqayisə üçün normallaşdırır (durğu işarələrini təmizləyir, kiçik hərfə çevirir).
 */
export function normalizeAzText(input: string): string {
  return input
    .toLocaleLowerCase('az-AZ')
    .replace(/[.,!?;:"'“”‘’()—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * İki cümlə arasındakı söz uyğunluğunu hesablayır (0 - 100).
 */
function calculateTokenSimilarity(spoken: string, target: string): number {
  const spokenWords = normalizeAzText(spoken).split(' ').filter(Boolean);
  const targetWords = normalizeAzText(target).split(' ').filter(Boolean);

  if (spokenWords.length === 0 || targetWords.length === 0) return 0;

  let matches = 0;
  for (const tw of targetWords) {
    if (spokenWords.some((sw) => sw === tw || sw.startsWith(tw.slice(0, 3)) || tw.startsWith(sw.slice(0, 3)))) {
      matches += 1;
    }
  }

  return Math.round((matches / targetWords.length) * 100);
}

/**
 * Şagirdin dediyi cümləni dialoq addımı ilə müqayisə edir və motivasiyaedici rəy qaytarır.
 * Qayda: heç vaxt sərt tənqid yoxdur — həmişə müsbət ton və qısa düzəliş verilir.
 */
export function evaluateSpeech(
  rawSpokenText: string,
  step: DialogueStep,
  speakingDurationMs: number
): SpeechEvaluation {
  const cleaned = rawSpokenText.trim();
  const normalizedSpoken = normalizeAzText(cleaned);

  // Əgər şagirdin səsi çox qısa və ya boş gəldisə
  if (!normalizedSpoken) {
    return {
      spokenText: '',
      correctedText: step.suggestedCorrection,
      hasMistake: true,
      similarityScore: 0,
      status: 'try_again',
      encouragement: getEncouragementMessage('try_again'),
      starsEarned: 1, // Cəhd etdiyi üçün yenə 1 ulduz!
      tips: ['Mikrofona bir az yaxın danışa bilərsən.'],
    };
  }

  // Nümunə cavablardan ən yüksək uyğunluğu tap
  let bestScore = 0;
  let bestTarget = step.suggestedCorrection;
  for (const candidate of step.expectedResponses) {
    const score = calculateTokenSimilarity(normalizedSpoken, candidate);
    if (score > bestScore) {
      bestScore = score;
      bestTarget = candidate;
    }
  }

  // Açar söz uyğunluğu (azad və təbii cavabları da qəbul etmək üçün)
  const matchedKeywords = step.keywords.filter((kw) =>
    normalizedSpoken.includes(normalizeAzText(kw))
  );
  const keywordBonus = matchedKeywords.length >= 2 ? 25 : matchedKeywords.length === 1 ? 15 : 0;
  const wordCount = normalizedSpoken.split(' ').filter(Boolean).length;

  const finalScore = Math.min(100, bestScore + keywordBonus + (wordCount >= 3 ? 10 : 0));

  // Sürətli danışıq ipucu (saniyədə 3.4+ söz)
  const durationSec = Math.max(0.8, speakingDurationMs / 1000);
  const wordsPerSecond = wordCount / durationSec;
  const tips: string[] = [];

  if (wordsPerSecond > 3.3 && wordCount >= 3) {
    tips.push('Bir az daha yavaş danışsaq, səsin daha aydın eşidilər.');
  }
  if (wordCount === 1) {
    tips.push('Tam cümlə ilə cavab vermək danışığını daha da gücləndirir.');
  }

  let status: FeedbackStatus = 'try_again';
  let hasMistake = true;
  let starsEarned = 1;

  if (finalScore >= 70) {
    status = 'great';
    hasMistake = false;
    starsEarned = 3;
  } else if (finalScore >= 40 || matchedKeywords.length >= 1) {
    status = 'good';
    hasMistake = finalScore < 65;
    starsEarned = 2;
  }

  // Düzgün variant həmişə böyük hərflə başlayan tam cümlə kimi göstərilir
  const correctedDisplay = hasMistake
    ? step.suggestedCorrection
    : bestTarget.length > cleaned.length
      ? step.suggestedCorrection
      : cleaned;

  return {
    spokenText: cleaned,
    correctedText: correctedDisplay,
    hasMistake,
    similarityScore: finalScore,
    status,
    encouragement: getEncouragementMessage(status),
    starsEarned,
    tips,
  };
}
