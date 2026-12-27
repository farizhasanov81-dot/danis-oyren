import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SpeechEvaluation } from '../types';
import { COLORS } from '../theme/colors';

interface Props {
  evaluation: SpeechEvaluation;
  isSpeaking: boolean;
  onReplayFeedback: () => void;
  onRetry: () => void;
  onNext: () => void;
  isLastStep: boolean;
}

export const FeedbackCard: React.FC<Props> = ({
  evaluation,
  isSpeaking,
  onReplayFeedback,
  onRetry,
  onNext,
  isLastStep,
}) => {
  const stars = '⭐'.repeat(evaluation.starsEarned);
  const cardBg =
    evaluation.status === 'great'
      ? COLORS.secondarySoft
      : evaluation.status === 'good'
        ? COLORS.accentSoft
        : COLORS.coralSoft;

  return (
    <View style={[styles.card, { backgroundColor: cardBg }]}>
      <View style={styles.headerRow}>
        <Text style={styles.stars}>{stars}</Text>
        <Text style={styles.encouragement}>{evaluation.encouragement}</Text>
      </View>

      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Sənin dediyin:</Text>
        <Text style={styles.detailValue}>
          {evaluation.spokenText ? `“${evaluation.spokenText}”` : 'Səs aydın eşidilmədi'}
        </Text>
      </View>

      {evaluation.hasMistake && (
        <View style={[styles.detailBox, styles.correctionBox]}>
          <Text style={styles.correctionLabel}>Düzgün variant:</Text>
          <Text style={styles.correctionValue}>“{evaluation.correctedText}”</Text>
        </View>
      )}

      {evaluation.tips.length > 0 && (
        <View style={styles.tipsBox}>
          {evaluation.tips.map((tip, idx) => (
            <Text key={idx} style={styles.tipText}>
              💡 {tip}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.actions}>
        <Pressable onPress={onReplayFeedback} style={styles.smallBtn} disabled={isSpeaking}>
          <Ionicons name="volume-high" size={20} color={COLORS.primary} />
          <Text style={styles.smallBtnText}>Yenidən dinlə</Text>
        </Pressable>

        <Pressable onPress={onRetry} style={styles.smallBtn} disabled={isSpeaking}>
          <Ionicons name="refresh" size={20} color={COLORS.coral} />
          <Text style={[styles.smallBtnText, { color: COLORS.coral }]}>Yenidən cəhd et</Text>
        </Pressable>
      </View>

      <Pressable onPress={onNext} style={styles.nextBtn}>
        <Text style={styles.nextBtnText}>
          {isLastStep ? 'Nəticəyə bax 🎉' : 'Növbəti sual →'}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 18,
    marginTop: 12,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
  },
  headerRow: {
    alignItems: 'center',
    marginBottom: 12,
  },
  stars: {
    fontSize: 28,
    marginBottom: 4,
  },
  encouragement: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  detailBox: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  detailValue: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 2,
  },
  correctionBox: {
    borderWidth: 1.5,
    borderColor: '#FDBA74',
  },
  correctionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C2410C',
  },
  correctionValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#9A3412',
    marginTop: 2,
  },
  tipsBox: {
    marginTop: 4,
    marginBottom: 8,
    gap: 4,
  },
  tipText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  smallBtn: {
    flex: 1,
    minWidth: 135,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  smallBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  nextBtn: {
    backgroundColor: COLORS.secondary,
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: 'center',
  },
  nextBtnText: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: '800',
  },
});
