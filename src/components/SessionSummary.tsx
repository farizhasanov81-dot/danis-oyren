import React, { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AttemptRecord, DialogueTopic } from '../types';
import { LEVEL_META } from '../data/dialogues';
import { getSummaryMessage } from '../utils/encouragement';
import { speakAzerbaijani, stopSpeaking } from '../services/ttsService';
import { COLORS } from '../theme/colors';

interface Props {
  topic: DialogueTopic;
  records: AttemptRecord[];
  onReplayTopic: () => void;
  onChooseNewTopic: () => void;
}

export const SessionSummary: React.FC<Props> = ({
  topic,
  records,
  onReplayTopic,
  onChooseNewTopic,
}) => {
  const totalStars = records.reduce((sum, r) => sum + r.starsEarned, 0);
  const maxStars = topic.steps.length * 3;
  const summaryText = getSummaryMessage(totalStars, maxStars);

  useEffect(() => {
    speakAzerbaijani(
      `Təbriklər! ${topic.title} mövzusunu tamamladın. ${totalStars} ulduz qazandın. ${summaryText}`,
      LEVEL_META[topic.level].speakingRate
    );
    return () => {
      stopSpeaking();
    };
  }, [topic, totalStars, summaryText]);

  return (
    <View style={styles.container}>
      <Text style={styles.bigEmoji}>🎉👏🌟</Text>
      <Text style={styles.title}>Sessiya tamamlandı!</Text>
      <Text style={styles.topicName}>
        {topic.emoji} {topic.title}
      </Text>

      <View style={styles.scoreCard}>
        <Text style={styles.scoreStars}>⭐ {totalStars} / {maxStars}</Text>
        <Text style={styles.scoreMessage}>{summaryText}</Text>
      </View>

      <View style={styles.list}>
        {records.map((item, idx) => (
          <View key={item.stepId} style={styles.recordCard}>
            <Text style={styles.recordIdx}>
              {idx + 1}. {item.promptText}
            </Text>
            <Text style={styles.recordSpoken}>
              Sən: {item.spokenText || '—'}
            </Text>
            <Text style={styles.recordStars}>
              {'⭐'.repeat(item.starsEarned)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <Pressable onPress={onReplayTopic} style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>🔁 Bu mövzunu yenə məşq et</Text>
        </Pressable>

        <Pressable onPress={onChooseNewTopic} style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>✨ Başqa mövzu seç</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    alignItems: 'center',
    paddingVertical: 16,
  },
  bigEmoji: {
    fontSize: 52,
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.text,
  },
  topicName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 4,
    marginBottom: 16,
  },
  scoreCard: {
    width: '100%',
    backgroundColor: COLORS.accentSoft,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FCD34D',
    marginBottom: 18,
  },
  scoreStars: {
    fontSize: 30,
    fontWeight: '900',
    color: '#B45309',
  },
  scoreMessage: {
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '700',
    color: COLORS.text,
    textAlign: 'center',
    marginTop: 8,
  },
  list: {
    width: '100%',
    gap: 10,
    marginBottom: 20,
  },
  recordCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  recordIdx: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  recordSpoken: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  recordStars: {
    fontSize: 16,
    marginTop: 4,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '800',
  },
  secondaryBtn: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  secondaryBtnText: {
    color: COLORS.primary,
    fontSize: 17,
    fontWeight: '700',
  },
});
