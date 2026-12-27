import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

interface Props {
  isRecording: boolean;
  isProcessing: boolean;
  disabled?: boolean;
  onPress: () => void;
}

export const MicButton: React.FC<Props> = ({
  isRecording,
  isProcessing,
  disabled,
  onPress,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isRecording) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.14,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      );
      loop.start();
      return () => loop.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isRecording, pulseAnim]);

  const bgColor = isRecording ? COLORS.danger : isProcessing ? COLORS.textMuted : COLORS.primary;
  const label = isProcessing
    ? 'Yoxlanılır...'
    : isRecording
      ? 'Bitirmək üçün toxun'
      : 'Danışmaq üçün toxun';

  return (
    <View style={styles.wrap}>
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <Pressable
          onPress={onPress}
          disabled={disabled || isProcessing}
          style={({ pressed }) => [
            styles.button,
            {
              backgroundColor: bgColor,
              opacity: disabled || isProcessing ? 0.65 : pressed ? 0.9 : 1,
            },
          ]}
        >
          <Ionicons
            name={isRecording ? 'stop' : isProcessing ? 'hourglass' : 'mic'}
            size={48}
            color={COLORS.white}
          />
        </Pressable>
      </Animated.View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    marginVertical: 14,
  },
  button: {
    width: 112,
    height: 112,
    borderRadius: 56,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0284C7',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 5,
  },
  label: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
});
