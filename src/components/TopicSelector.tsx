import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DialogueTopic, DifficultyLevel } from '../types';
import { LEVEL_META } from '../data/dialogues';
import { COLORS, LEVEL_COLORS } from '../theme/colors';

interface Props {
  level: DifficultyLevel;
  topics: DialogueTopic[];
  onSelectTopic: (topic: DialogueTopic) => void;
  onBack: () => void;
}

export const TopicSelector: React.FC<Props> = ({
  level,
  topics,
  onSelectTopic,
  onBack,
}) => {
  const levelInfo = LEVEL_META[level];
  const palette = LEVEL_COLORS[level];

  return (
    <View style={styles.container}>
      <Pressable onPress={onBack} style={styles.backButton}>
        <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
        <Text style={styles.backText}>Səviyyələrə qayıt</Text>
      </Pressable>

      <View style={[styles.levelPill, { backgroundColor: palette.bg, borderColor: palette.border }]}>
        <Text style={[styles.levelPillText, { color: palette.badge }]}>
          {levelInfo.emoji} {levelInfo.label} səviyyə
        </Text>
      </View>

      <Text style={styles.title}>Hansı mövzuda söhbət edək?</Text>

      <View style={styles.list}>
        {topics.map((topic) => (
          <Pressable
            key={topic.id}
            onPress={() => onSelectTopic(topic)}
            style={({ pressed }) => [
              styles.card,
              { transform: [{ scale: pressed ? 0.98 : 1 }] },
            ]}
          >
            <Text style={styles.emoji}>{topic.emoji}</Text>
            <View style={styles.info}>
              <Text style={styles.cardTitle}>{topic.title}</Text>
              <Text style={styles.cardSubtitle}>{topic.subtitle}</Text>
              <Text style={styles.stepCount}>{topic.steps.length} sual-cavab</Text>
            </View>
            <Ionicons name="play-circle" size={44} color={palette.main} />
          </Pressable>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    paddingVertical: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  backText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
  },
  levelPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1.5,
    marginBottom: 10,
  },
  levelPillText: {
    fontSize: 15,
    fontWeight: '700',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 18,
  },
  list: {
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    padding: 18,
    gap: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  emoji: {
    fontSize: 40,
  },
  info: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  cardSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  stepCount: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: 6,
  },
});
