import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

export const PrivacyBadge: React.FC = () => {
  return (
    <View style={styles.badge}>
      <Ionicons name="shield-checkmark" size={18} color={COLORS.secondary} />
      <Text style={styles.text}>
        Məxfilik qorunur: səs yazın yalnız real-time emal edilir, heç bir yerdə saxlanılmır.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.secondarySoft,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 12,
  },
  text: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: '#065F46',
    fontWeight: '600',
  },
});
