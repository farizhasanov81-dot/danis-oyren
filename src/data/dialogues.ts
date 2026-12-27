import { DialogueTopic } from '../types';

/**
 * 11–13 yaş (7-ci sinif) şagirdləri üçün gündəlik danışıq və sual-cavab mövzuları.
 * Bütün cümlələr koxlear implantlı şagirdin rahat anlaması üçün qısa, aydın və təbiidir.
 */
export const DIALOGUE_TOPICS: DialogueTopic[] = [
  // ===================== ASAN SƏVİYYƏ =====================
  {
    id: 'asan-salam',
    title: 'Salamlaşma və hal-əhval',
    subtitle: 'Qısa və aydın gündəlik salamlaşma',
    emoji: '👋',
    level: 'asan',
    steps: [
      {
        id: 'as-1',
        promptText: 'Salam! Necəsən?',
        hint: 'Məsələn: “Salam, yaxşıyam” deyə bilərsən.',
        expectedResponses: ['salam yaxşıyam', 'yaxşıyam', 'çox yaxşıyam', 'sağ ol yaxşıyam'],
        suggestedCorrection: 'Salam, mən yaxşıyam.',
        keywords: ['salam', 'yaxşı', 'əla'],
      },
      {
        id: 'as-2',
        promptText: 'Bu gün kefin necədir?',
        hint: 'Məsələn: “Bu gün kefim əladır.”',
        expectedResponses: ['kefim əladır', 'yaxşıdır', 'bu gün kefim yaxşıdır', 'əladır'],
        suggestedCorrection: 'Bu gün kefim yaxşıdır.',
        keywords: ['kefim', 'yaxşı', 'əla', 'şad'],
      },
      {
        id: 'as-3',
        promptText: 'Sənə xoş gün arzulayıram. Sağ ol!',
        hint: '“Çox sağ ol” və ya “Sağ ol” deyə bilərsən.',
        expectedResponses: ['sağ ol', 'çox sağ ol', 'təşəkkür edirəm', 'sənə də sağ ol'],
        suggestedCorrection: 'Çox sağ ol, sənə də xoş gün!',
        keywords: ['sağ', 'təşəkkür'],
      },
    ],
  },
  {
    id: 'asan-aile',
    title: 'Mənim ailəm',
    subtitle: 'Ev və ailə haqqında qısa suallar',
    emoji: '🏠',
    level: 'asan',
    steps: [
      {
        id: 'aa-1',
        promptText: 'Evdə kimlə yaşayırsan?',
        hint: 'Məsələn: “Anam və atamla yaşayıram.”',
        expectedResponses: ['anam və atamla yaşayıram', 'ailəmlə yaşayıram', 'anamla yaşayıram'],
        suggestedCorrection: 'Mən ailəmlə yaşayıram.',
        keywords: ['anam', 'atam', 'ailəm', 'bacım', 'qardaşım', 'yaşayıram'],
      },
      {
        id: 'aa-2',
        promptText: 'Sevdiyin yemək nədir?',
        hint: 'Məsələn: “Mən plov xoşlayıram.”',
        expectedResponses: ['mən plov xoşlayıram', 'dolma xoşlayıram', 'pizza xoşlayıram', 'plov'],
        suggestedCorrection: 'Mən plov xoşlayıram.',
        keywords: ['xoşlayıram', 'sevirəm', 'yemək', 'plov', 'dolma', 'pizza', 'şorba', 'dönər'],
      },
      {
        id: 'aa-3',
        promptText: 'Axşam evdə nə edirsən?',
        hint: 'Məsələn: “Dərs oxuyuram” və ya “Oyun oynayıram.”',
        expectedResponses: ['dərs oxuyuram', 'kitab oxuyuram', 'oyun oynayıram', 'dincəlirəm'],
        suggestedCorrection: 'Axşam evdə dərs oxuyuram.',
        keywords: ['dərs', 'oxuyuram', 'oyun', 'film', 'dincəlirəm'],
      },
    ],
  },

  // ===================== ORTA SƏVİYYƏ =====================
  {
    id: 'orta-mekteb',
    title: 'Məktəb və dərslər',
    subtitle: '7-ci sinif həyatı və sevimli fənlər',
    emoji: '🎒',
    level: 'orta',
    steps: [
      {
        id: 'om-1',
        promptText: 'Bu gün məktəbdə neçə dərsin oldu?',
        hint: 'Məsələn: “Bu gün beş dərsim oldu.”',
        expectedResponses: ['bu gün beş dərsim oldu', 'altı dərsim oldu', 'beş dərsim oldu'],
        suggestedCorrection: 'Bu gün məktəbdə beş dərsim oldu.',
        keywords: ['dərsim', 'dərs', 'oldu', 'üç', 'dörd', 'beş', 'altı', 'yeddi', '3', '4', '5', '6', '7'],
      },
      {
        id: 'om-2',
        promptText: 'Ən çox hansı fənni sevirsən?',
        hint: 'Məsələn: “Mən riyaziyyatı çox sevirəm.”',
        expectedResponses: [
          'mən riyaziyyatı sevirəm',
          'azərbaycan dilini sevirəm',
          'ingilis dilini sevirəm',
          'informatikanı sevirəm',
        ],
        suggestedCorrection: 'Mən ən çox riyaziyyat fənnini sevirəm.',
        keywords: [
          'sevirəm',
          'xoşlayıram',
          'riyaziyyat',
          'dil',
          'tarix',
          'biologiya',
          'fizika',
          'coğrafiya',
          'informatika',
          'idman',
          'rəsm',
        ],
      },
      {
        id: 'om-3',
        promptText: 'Tənəffüsdə dostlarınla nə edirsən?',
        hint: 'Məsələn: “Dostlarımla söhbət edirəm və gəzirəm.”',
        expectedResponses: [
          'dostlarımla söhbət edirəm',
          'yemək yeyirik',
          'həyətdə gəzirik',
          'oyun oynayırıq',
        ],
        suggestedCorrection: 'Tənəffüsdə dostlarımla söhbət edirəm.',
        keywords: ['dost', 'söhbət', 'yemək', 'gəz', 'oyna', 'gülür'],
      },
      {
        id: 'om-4',
        promptText: 'Ev tapşırıqlarını saat neçədə edirsən?',
        hint: 'Məsələn: “Ev tapşırıqlarımı saat dörddə edirəm.”',
        expectedResponses: [
          'saat dörddə edirəm',
          'saat beşdə edirəm',
          'axşam edirəm',
          'məktəbdən sonra edirəm',
        ],
        suggestedCorrection: 'Ev tapşırıqlarımı məktəbdən sonra edirəm.',
        keywords: ['saat', 'edirəm', 'axşam', 'sonra', 'tapşırıq'],
      },
    ],
  },
  {
    id: 'orta-hobbi',
    title: 'Hobbi və boş vaxt',
    subtitle: 'İdman, musiqi və maraqlı məşğuliyyətlər',
    emoji: '⚽',
    level: 'orta',
    steps: [
      {
        id: 'oh-1',
        promptText: 'Boş vaxtlarında nə etməyi xoşlayırsan?',
        hint: 'Məsələn: “Rəsm çəkməyi və ya futbol oynamağı xoşlayıram.”',
        expectedResponses: [
          'futbol oynamağı xoşlayıram',
          'rəsm çəkməyi xoşlayıram',
          'musiqi dinləməyi xoşlayıram',
          'kitab oxumağı xoşlayıram',
        ],
        suggestedCorrection: 'Boş vaxtlarımda futbol oynamağı xoşlayıram.',
        keywords: ['xoşlayıram', 'sevirəm', 'futbol', 'rəsm', 'musiqi', 'kitab', 'oyun', 'üzgüçülük', 'film'],
      },
      {
        id: 'oh-2',
        promptText: 'Bunu həftədə neçə dəfə edirsən?',
        hint: 'Məsələn: “Həftədə iki dəfə edirəm.”',
        expectedResponses: ['həftədə iki dəfə', 'həftədə üç dəfə', 'hər gün edirəm'],
        suggestedCorrection: 'Mən bunu həftədə iki dəfə edirəm.',
        keywords: ['həftə', 'dəfə', 'gün', 'bir', 'iki', 'üç', 'dörd'],
      },
      {
        id: 'oh-3',
        promptText: 'Səninlə bu hobbi ilə məşğul olan dostun var?',
        hint: 'Məsələn: “Bəli, yaxın dostumla birlikdə edirik.”',
        expectedResponses: ['bəli dostumla edirik', 'bəli var', 'xeyr tək edirəm'],
        suggestedCorrection: 'Bəli, dostumla birlikdə məşğul oluruq.',
        keywords: ['bəli', 'xeyr', 'dost', 'var', 'tək', 'birlikdə'],
      },
    ],
  },

  // ===================== ÇƏTİN SƏVİYYƏ =====================
  {
    id: 'cetin-kafe',
    title: 'Kafedə sifariş vermək',
    subtitle: 'Real həyatda nəzakətli dialoq',
    emoji: '☕',
    level: 'cetin',
    steps: [
      {
        id: 'ck-1',
        promptText: 'Xoş gəldiniz! Bu gün nə sifariş etmək istəyirsiniz?',
        hint: 'Məsələn: “Salam, mənə bir stəkan çay və tort verin, zəhmət olmasa.”',
        expectedResponses: [
          'salam mənə çay və tort verin zəhmət olmasa',
          'bir şirə və sendviç istəyirəm',
          'mənə çay verin zəhmət olmasa',
        ],
        suggestedCorrection: 'Salam, zəhmət olmasa mənə bir stəkan çay və tort verin.',
        keywords: ['zəhmət', 'olmasa', 'istəyirəm', 'verin', 'çay', 'şirə', 'su', 'tort', 'sendviç', 'pizza'],
      },
      {
        id: 'ck-2',
        promptText: 'İçkiniz isti olsun, yoxsa soyuq?',
        hint: 'Məsələn: “Mənə ilıq olsun” və ya “Soyuq olsa yaxşı olar.”',
        expectedResponses: ['isti olsun', 'soyuq olsun', 'ilıq olsun', 'soyuq olsa yaxşı olar'],
        suggestedCorrection: 'İçkim soyuq olsa, daha yaxşı olar.',
        keywords: ['isti', 'soyuq', 'ilıq', 'olsun', 'yaxşı'],
      },
      {
        id: 'ck-3',
        promptText: 'Başqa bir istəyiniz varmı?',
        hint: 'Məsələn: “Xeyr, çox sağ olun. Hesab nə qədərdir?”',
        expectedResponses: [
          'xeyr çox sağ olun hesab nə qədərdir',
          'xeyr təşəkkür edirəm',
          'yox başqa istəyim yoxdur',
        ],
        suggestedCorrection: 'Xeyr, çox sağ olun. Hesab nə qədərdir?',
        keywords: ['xeyr', 'yox', 'sağ', 'təşəkkür', 'hesab', 'qədər'],
      },
    ],
  },
  {
    id: 'cetin-plan',
    title: 'Həftəsonu planları',
    subtitle: 'Gələcək zamanla fikrini ifadə etmək',
    emoji: '🌟',
    level: 'cetin',
    steps: [
      {
        id: 'cp-1',
        promptText: 'Bu həftəsonu haraya getməyi planlaşdırırsan?',
        hint: 'Məsələn: “Ailəmlə dəniz kənarına getməyi planlaşdırıram.”',
        expectedResponses: [
          'ailəmlə parka getməyi planlaşdırıram',
          'dəniz kənarına gedəcəyik',
          'nənəmgilə gedəcəyəm',
        ],
        suggestedCorrection: 'Bu həftəsonu ailəmlə parka getməyi planlaşdırıram.',
        keywords: ['planlaşdırıram', 'gedəcəyik', 'gedəcəyəm', 'park', 'dəniz', 'kənd', 'nənə', 'kino', 'ailə'],
      },
      {
        id: 'cp-2',
        promptText: 'Orada nə etmək sənə daha maraqlı olacaq?',
        hint: 'Məsələn: “Təmiz havada gəzmək və şəkil çəkmək maraqlı olacaq.”',
        expectedResponses: [
          'gəzmək və şəkil çəkmək maraqlı olacaq',
          'dostlarla oynamaq maraqlı olacaq',
          'filmə baxmaq xoş olacaq',
        ],
        suggestedCorrection: 'Orada gəzmək və şəkil çəkmək mənim üçün maraqlı olacaq.',
        keywords: ['maraqlı', 'olacaq', 'gəzmək', 'şəkil', 'oynamaq', 'dincəlmək', 'baxmaq'],
      },
      {
        id: 'cp-3',
        promptText: 'Hava yağışlı olsa, nə edərsən?',
        hint: 'Məsələn: “Yağış yağsa, evdə filmə baxaram.”',
        expectedResponses: [
          'yağış yağsa evdə filmə baxaram',
          'evdə kitab oxuyaram',
          'evdə oyun oynayaram',
        ],
        suggestedCorrection: 'Hava yağışlı olsa, evdə filmə baxaram.',
        keywords: ['evdə', 'film', 'kitab', 'oyun', 'oxuyaram', 'baxaram', 'oynayaram', 'olsa'],
      },
    ],
  },
];

export const LEVEL_META = {
  asan: {
    label: 'Asan',
    emoji: '🌱',
    description: 'Qısa cümlələr, çox yavaş temp',
    speakingRate: 0.72,
  },
  orta: {
    label: 'Orta',
    emoji: '⭐',
    description: 'Gündəlik dialoqlar, yavaş temp',
    speakingRate: 0.78,
  },
  cetin: {
    label: 'Çətin',
    emoji: '🚀',
    description: 'Daha uzun cavablar, aydın temp',
    speakingRate: 0.85,
  },
} as const;
