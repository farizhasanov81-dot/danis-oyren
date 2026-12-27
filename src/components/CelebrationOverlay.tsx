import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

interface Props {
  visible: boolean;
  starsEarned: number;
}

/**
 * Uşaq cavab verdikdə motivasiya üçün qısa ulduz və alqış animasiyası.
 */
export const CelebrationOverlay: React.FC<Props> = ({ visible, starsEarned }) => {
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      scaleAnim.setValue(0.3);
      opacityAnim.setValue(0);

      Animated.sequence([
        Animated.parallel([
          Animated.spring(scaleAnim, {
            toValue: 1.15,
            friction: 4,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 220,
            useNativeDriver: true,
          }),
        ]),
        Animated.delay(950),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, starsEarned, scaleAnim, opacityAnim]);

  if (!visible) return null;

  const emojiRow = starsEarned >= 3 ? '👏⭐🎉' : starsEarned === 2 ? '👏🌟' : '💪⭐';

  return (
    <View pointerEvents="none" style={styles.overlay}>
      <Animated.View
        style={[
          styles.bubble,
          {
            opacity: opacityAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.emojis}>{emojiRow}</Text>
        <Text style={styles.starsText}>+{starsEarned} ulduz!</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: '28%',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 50,
  },
  bubble: {
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: 28,
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: '#FDE68A',
    alignItems: 'center',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 8,
  },
  emojis: {
    fontSize: 42,
  },
  starsText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#B45309',
    marginTop: 4,
  },
});
