import { FeedbackStatus } from '../types';

const GREAT_MESSAGES = [
  'Əla cavab verdin! Çox aydın danışdın!',
  'Möhtəşəmsən! Səsin çox gözəl və aydın eşidildi!',
  'Afərin! Düzgün və tam cümlə qurdun!',
  'Super iş! Səninlə fəxr edirəm!',
];

const GOOD_MESSAGES = [
  'Çox yaxşı! Bir az da aydın danışsaq, əla olacaq!',
  'Əla cəhd etdin! Çox yaxınlaşdın!',
  'Yaxşı gedirsən! Gəl düzgün variantı birlikdə təkrarlayaq.',
  'Afərin, çox cəsarətlisən! Bir az daha yavaş danışsaq daha yaxşı olar.',
];

const TRY_AGAIN_MESSAGES = [
  'Əla cəhd etdin! Gəl bir az daha yavaş və sakit təkrarlayaq.',
  'Heç nə olmaz, öyrənmək belə olur! İndi düzgün cümləni dinləyək.',
  'Səninlə məşq etmək çox xoşdur! Bir daha cəhd edə bilərsən.',
];

function pickRandom(items: string[]): string {
  return items[Math.floor(Math.random() * items.length)];
}

export function getEncouragementMessage(status: FeedbackStatus): string {
  if (status === 'great') return pickRandom(GREAT_MESSAGES);
  if (status === 'good') return pickRandom(GOOD_MESSAGES);
  return pickRandom(TRY_AGAIN_MESSAGES);
}

export function getSummaryMessage(totalStars: number, maxStars: number): string {
  const ratio = maxStars > 0 ? totalStars / maxStars : 1;
  if (ratio >= 0.8) {
    return 'Bugünkü məşq möhtəşəm keçdi! Sən çox gözəl danışdın və dinlədin!';
  }
  if (ratio >= 0.5) {
    return 'Çox yaxşı iş gördün! Hər məşqdə səsin daha aydın və inamlı olur!';
  }
  return 'Cəhd etdiyin üçün afərin! Hər addım səni daha da güclü edir!';
}
