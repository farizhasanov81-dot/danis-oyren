import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  AppScreen,
  AttemptRecord,
  DialogueTopic,
  DifficultyLevel,
} from './src/types';
import { DIALOGUE_TOPICS } from './src/data/dialogues';
import { COLORS } from './src/theme/colors';
import { LevelSelector } from './src/components/LevelSelector';
import { TopicSelector } from './src/components/TopicSelector';
import { DialogueScreen } from './src/components/DialogueScreen';
import { SessionSummary } from './src/components/SessionSummary';
import { PrivacyBadge } from './src/components/PrivacyBadge';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>('orta');
  const [selectedTopic, setSelectedTopic] = useState<DialogueTopic | null>(null);
  const [sessionRecords, setSessionRecords] = useState<AttemptRecord[]>([]);

  const topicsForLevel = useMemo(
    () => DIALOGUE_TOPICS.filter((topic) => topic.level === selectedLevel),
    [selectedLevel]
  );

  const handleSelectLevel = (level: DifficultyLevel) => {
    setSelectedLevel(level);
    setScreen('topics');
  };

  const handleSelectTopic = (topic: DialogueTopic) => {
    setSelectedTopic(topic);
    setSessionRecords([]);
    setScreen('dialogue');
  };

  const handleFinishSession = (records: AttemptRecord[]) => {
    setSessionRecords(records);
    setScreen('summary');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.inner}>
          {screen === 'home' && (
            <>
              <LevelSelector onSelectLevel={handleSelectLevel} />
              <View style={styles.privacyWrap}>
                <PrivacyBadge />
              </View>
            </>
          )}

          {screen === 'topics' && (
            <TopicSelector
              level={selectedLevel}
              topics={topicsForLevel}
              onSelectTopic={handleSelectTopic}
              onBack={() => setScreen('home')}
            />
          )}

          {screen === 'dialogue' && selectedTopic && (
            <DialogueScreen
              topic={selectedTopic}
              onBackToTopics={() => setScreen('topics')}
              onFinishSession={handleFinishSession}
            />
          )}

          {screen === 'summary' && selectedTopic && (
            <SessionSummary
              topic={selectedTopic}
              records={sessionRecords}
              onReplayTopic={() => {
                setSessionRecords([]);
                setScreen('dialogue');
              }}
              onChooseNewTopic={() => setScreen('topics')}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingVertical: 20,
    justifyContent: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
  },
  privacyWrap: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
  },
});
