import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AttemptRecord, DialogueTopic, SpeechEvaluation } from '../types';
import { LEVEL_META } from '../data/dialogues';
import {
  cancelAudioRecording,
  startAudioRecording,
  stopAudioRecording,
} from '../services/audioService';
import { transcribeAzerbaijaniAudio } from '../services/sttService';
import {
  speakAzerbaijani,
  speakFeedbackSequence,
  stopSpeaking,
} from '../services/ttsService';
import { evaluateSpeech } from '../utils/textAnalyzer';
import { COLORS } from '../theme/colors';
import { MicButton } from './MicButton';
import { FeedbackCard } from './FeedbackCard';
import { CelebrationOverlay } from './CelebrationOverlay';
import { PrivacyBadge } from './PrivacyBadge';

interface Props {
  topic: DialogueTopic;
  onBackToTopics: () => void;
  onFinishSession: (records: AttemptRecord[]) => void;
}

export const DialogueScreen: React.FC<Props> = ({
  topic,
  onBackToTopics,
  onFinishSession,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<SpeechEvaluation | null>(null);
  const [records, setRecords] = useState<AttemptRecord[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);

  const currentStep = topic.steps[stepIndex];
  const levelInfo = LEVEL_META[topic.level];
  const totalStars = records.reduce((acc, item) => acc + item.starsEarned, 0);
  const progressPct = Math.round(((stepIndex + 1) / topic.steps.length) * 100);

  const playPrompt = useCallback(
    async (text: string, rate: number) => {
      setIsSpeaking(true);
      try {
        await speakAzerbaijani(text, rate);
      } finally {
        setIsSpeaking(false);
      }
    },
    []
  );

  useEffect(() => {
    setEvaluation(null);
    setErrorMsg(null);
    playPrompt(currentStep.promptText, levelInfo.speakingRate);

    return () => {
      stopSpeaking();
      cancelAudioRecording();
    };
  }, [currentStep.promptText, levelInfo.speakingRate, playPrompt]);

  const handleMicPress = async () => {
    setErrorMsg(null);

    if (!isRecording) {
      await stopSpeaking();
      setIsSpeaking(false);
      try {
        await startAudioRecording();
        setIsRecording(true);
      } catch (err: any) {
        setErrorMsg(err?.message || 'Mikrofonu başlatmaq alınmadı.');
      }
      return;
    }

    // Yazını dayandır və dərhal Google Cloud STT (az-AZ) ilə emal et
    setIsRecording(false);
    setIsProcessing(true);

    try {
      const audioPayload = await stopAudioRecording();
      const spokenText = await transcribeAzerbaijaniAudio(audioPayload);
      const result = evaluateSpeech(spokenText, currentStep, audioPayload.durationMs);

      setEvaluation(result);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 1600);

      setRecords((prev) => {
        const filtered = prev.filter((item) => item.stepId !== currentStep.id);
        return [
          ...filtered,
          {
            stepId: currentStep.id,
            promptText: currentStep.promptText,
            spokenText: result.spokenText,
            correctedText: result.correctedText,
            status: result.status,
            starsEarned: result.starsEarned,
          },
        ];
      });

      setIsSpeaking(true);
      await speakFeedbackSequence({
        spokenText: result.spokenText,
        correctedText: result.correctedText,
        hasMistake: result.hasMistake,
        encouragement: result.encouragement,
        speakingRate: levelInfo.speakingRate,
      });
    } catch (err: any) {
      setErrorMsg(err?.message || 'Xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.');
    } finally {
      setIsProcessing(false);
      setIsSpeaking(false);
    }
  };

  const handleReplayFeedback = async () => {
    if (!evaluation) return;
    setIsSpeaking(true);
    try {
      await speakFeedbackSequence({
        spokenText: evaluation.spokenText,
        correctedText: evaluation.correctedText,
        hasMistake: evaluation.hasMistake,
        encouragement: evaluation.encouragement,
        speakingRate: levelInfo.speakingRate,
      });
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleNext = () => {
    stopSpeaking();
    if (stepIndex + 1 < topic.steps.length) {
      setStepIndex((i) => i + 1);
    } else {
      onFinishSession(records);
    }
  };

  const handleRetry = () => {
    stopSpeaking();
    setEvaluation(null);
    setErrorMsg(null);
  };

  return (
    <View style={styles.container}>
      <CelebrationOverlay
        visible={showCelebration}
        starsEarned={evaluation?.starsEarned || 1}
      />

      <View style={styles.topRow}>
        <Pressable onPress={onBackToTopics} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color={COLORS.primary} />
          <Text style={styles.backBtnText}>Mövzular</Text>
        </Pressable>

        <View style={styles.starPill}>
          <Text style={styles.starPillText}>⭐ {totalStars}</Text>
        </View>
      </View>

      {/* İrəliləyiş xətti */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
      </View>
      <Text style={styles.progressLabel}>
        {topic.emoji} {topic.title} • Sual {stepIndex + 1} / {topic.steps.length}
      </Text>

      {/* Sual kartı */}
      <View style={styles.promptCard}>
        <Text style={styles.promptText}>{currentStep.promptText}</Text>
        <Text style={styles.hintText}>💡 İpucu: {currentStep.hint}</Text>

        <View style={styles.listenRow}>
          <Pressable
            onPress={() => playPrompt(currentStep.promptText, levelInfo.speakingRate)}
            style={styles.listenBtn}
            disabled={isRecording || isProcessing}
          >
            <Ionicons name="volume-medium" size={22} color={COLORS.white} />
            <Text style={styles.listenBtnText}>Dinlə</Text>
          </Pressable>

          <Pressable
            onPress={() =>
              playPrompt(currentStep.promptText, Math.max(0.65, levelInfo.speakingRate - 0.1))
            }
            style={styles.slowBtn}
            disabled={isRecording || isProcessing}
          >
            <Text style={styles.slowBtnText}>🐢 Daha yavaş</Text>
          </Pressable>
        </View>
      </View>

      {errorMsg && (
        <View style={styles.errorBox}>
          <Ionicons name="alert-circle" size={20} color={COLORS.danger} />
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      )}

      {!evaluation ? (
        <MicButton
          isRecording={isRecording}
          isProcessing={isProcessing}
          onPress={handleMicPress}
        />
      ) : (
        <FeedbackCard
          evaluation={evaluation}
          isSpeaking={isSpeaking}
          onReplayFeedback={handleReplayFeedback}
          onRetry={handleRetry}
          onNext={handleNext}
          isLastStep={stepIndex + 1 >= topic.steps.length}
        />
      )}

      <PrivacyBadge />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
    paddingVertical: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
  },
  starPill: {
    backgroundColor: COLORS.accentSoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  starPillText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#B45309',
  },
  progressTrack: {
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 999,
  },
  progressLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginTop: 6,
    marginBottom: 14,
  },
  promptCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 26,
    padding: 22,
    borderWidth: 2,
    borderColor: '#BAE6FD',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  promptText: {
    fontSize: 26,
    lineHeight: 35,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  hintText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 10,
  },
  listenRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 18,
    flexWrap: 'wrap',
  },
  listenBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 18,
  },
  listenBtnText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '800',
  },
  slowBtn: {
    backgroundColor: COLORS.surfaceSoft,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: '#7DD3FC',
  },
  slowBtnText: {
    color: COLORS.primaryDark,
    fontSize: 16,
    fontWeight: '800',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FEE2E2',
    borderRadius: 14,
    padding: 12,
    marginTop: 12,
  },
  errorText: {
    flex: 1,
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: '600',
  },
});
