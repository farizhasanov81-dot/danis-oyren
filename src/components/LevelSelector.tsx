import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DifficultyLevel } from '../types';
import { LEVEL_META } from '../data/dialogues';
import { COLORS, LEVEL_COLORS } from '../theme/colors';

interface Props {
  onSelectLevel: (level: DifficultyLevel) => void;
}

const LEVELS: DifficultyLevel[] = ['asan', 'orta', 'cetin'];

export const LevelSelector: React.FC<Props> = ({ onSelectLevel }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heroEmoji}>🎧🗣️</Text>
      <Text style={styles.title}>Danış və Öyrən</Text>
      <Text style={styles.subtitle}>
        Azərbaycan dilində yavaş, aydın və əyləncəli danışıq məşqi!
      </Text>

      <Text style={styles.sectionLabel}>Çətinlik səviyyəsini seç:</Text>

      <View style={styles.list}>
        {LEVELS.map((level) => {
          const meta = LEVEL_META[level];
          const palette = LEVEL_COLORS[level];
          return (
            <Pressable
              key={level}
              onPress={() => onSelectLevel(level)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                },
              ]}
            >
              <Text style={styles.cardEmoji}>{meta.emoji}</Text>
              <View style={styles.cardTextWrap}>
                <Text style={[styles.cardTitle, { color: palette.badge }]}>
                  {meta.label}
                </Text>
                <Text style={styles.cardDesc}>{meta.description}</Text>
              </View>
              <View style={[styles.goCircle, { backgroundColor: palette.main }]}>
                <Text style={styles.goArrow}>→</Text>
              </View>
            </Pressable>
          );
        })}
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
  heroEmoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 24,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
    paddingHorizontal: 12,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  list: {
    width: '100%',
    gap: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 22,
    padding: 18,
    gap: 14,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardEmoji: {
    fontSize: 38,
  },
  cardTextWrap: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
  },
  cardDesc: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  goCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goArrow: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '800',
  },
});
