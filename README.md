# Danış və Öyrən 🎧🗣️

13 yaşlı, koxlear implant əməliyyatı keçirmiş 7-ci sinif şagirdləri üçün **Azərbaycan dilində dinləmə, anlama və danışma** bacarıqlarını inkişaf etdirən **Expo (React Native + Web + TypeScript)** tətbiqi.

## Əsas Xüsusiyyətlər

- **3 çətinlik səviyyəsi:** Asan, Orta, Çətin
- **11–13 yaşa uyğun dialoqlar:** Salamlaşma, ailə, məktəb və dərslər, hobbi, kafedə sifariş, həftəsonu planları
- **Yavaş və aydın səsli oxunuş:** Google Cloud Text-to-Speech API (`az-AZ`, yavaş temp, uşaq üçün yumşaq ton) + "Daha yavaş" düyməsi
- **Real-time səs tanıma:** Google Cloud Speech-to-Text API (`az-AZ`)
- **Dərhal 3-addımlı geri əlaqə:**
  1. Uşağın dediyini yavaş və aydın təkrar edir
  2. Səhv varsa, yumşaq şəkildə düzgün variantı deyir
  3. Motivasiyaedici qısa səsli təşviq verir (*"Əla cavab verdin!"*, *"Çox yaxşı!"*, *"Bir az daha yavaş danışsaq daha yaxşı olar"*)
- **Vizual motivasiya:** Ulduz sayğacı, alqış/ulduz animasiyası, irəliləyiş xətti və hər sessiya sonunda müsbət xülasə
- **Məxfilik:** Səs yazısı **yalnız real-time emal üçün** RAM-da istifadə olunur. Serverdə və ya cihazda heç bir səs faylı saxlanılmır. Mobil cihazda müvəqqəti fayl oxunan kimi dərhal silinir.

> **Qeyd (`az-AZ` TTS haqqında):** Google Cloud Text-to-Speech-də Azərbaycan dili (`az-AZ`) Preview mərhələsindədir. API açarı daxil edilmədikdə və ya region/səs məhdudiyyəti olduqda, tətbiq dayanmır — avtomatik olaraq cihazın/brauzerin daxili `expo-speech` mühərrikinə keçir.

## Layihə Strukturu

```text
danis-oyren/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── babel.config.js
├── .env.example
├── .gitignore
├── LICENSE
├── README.md
└── src/
    ├── types/index.ts
    ├── theme/colors.ts
    ├── data/dialogues.ts
    ├── utils/
    │   ├── textAnalyzer.ts
    │   └── encouragement.ts
    ├── services/
    │   ├── audioService.ts
    │   ├── sttService.ts
    │   └── ttsService.ts
    └── components/
        ├── LevelSelector.tsx
        ├── TopicSelector.tsx
        ├── DialogueScreen.tsx
        ├── MicButton.tsx
        ├── FeedbackCard.tsx
        ├── CelebrationOverlay.tsx
        ├── SessionSummary.tsx
        └── PrivacyBadge.tsx
```

## Quraşdırma və İşə Salma

1. **Asılılıqları quraşdırın:**
   ```bash
   npm install
   ```

2. **API açarlarını `.env` faylına əlavə edin:**
   ```bash
   cp .env.example .env
   ```
   `.env` faylını açıb Google Cloud Console-dan aldığınız açarları yazın:
   - `EXPO_PUBLIC_GOOGLE_CLOUD_STT_API_KEY` (Cloud Speech-to-Text API aktiv olmalıdır)
   - `EXPO_PUBLIC_GOOGLE_CLOUD_TTS_API_KEY` (Cloud Text-to-Speech API aktiv olmalıdır)

3. **Web brauzerdə işə salın:**
   ```bash
   npm run web
   ```
   (Brauzer mikrofon icazəsi istəyəndə **Allow / İcazə ver** seçin.)

4. **Mobil telefonda test edin (Expo Go):**
   ```bash
   npm start
   ```

## Təhlükəsizlik və Məxfilik Tövsiyəsi

- `.env` faylı `.gitignore` siyahısındadır — heç vaxt GitHub-a yükləməyin.
- Google Cloud Console-da API açarlarını yalnız **Speech-to-Text API** və **Text-to-Speech API** ilə məhdudlaşdırın (HTTP referrer / tətbiq məhdudiyyəti qoyun).

## GitHub-a Yükləmə Təlimatı

```bash
git init
git add .
git commit -m "İlk versiya: Danış və Öyrən Expo tətbiqi"
git branch -M main
git remote add origin https://github.com/ISTIFADECI_ADINIZ/danis-oyren.git
git push -u origin main
```

## Lisenziya

Bu layihə [MIT Lisenziyası](LICENSE) ilə paylaşılır.
