import { palette } from '../../../../theme';
import { useNavigation } from '@react-navigation/native';
import LottieView from 'lottie-react-native';
import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import {
  Alert,
  Animated,
  ImageBackground,
  Modal,
  PermissionsAndroid,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { DrawnPic, hasDrawnPic } from '../../../../components/kz/LearnPictures';
import FastImage from 'react-native-fast-image';
import RNHapticFeedback from 'react-native-haptic-feedback';
import Tts from 'react-native-tts';
import Voice from '@dev-amirzubair/react-native-voice';
import { useDispatch, useSelector } from 'react-redux';
import { images } from '../../../../assets/images';

import { Strings } from '../../../../constants/strings';
import { useNetworkImageHandler } from '../../../../hooks';
import { setAlphabetProgress } from '../../../../redux/slices/alphabetsExerciseSlice';

import { BodyLg, Hero, IconButton, Kiddu, KZButton, Label, Title, TopBar, GoldStar } from '../../../../components/kz';
import { Icon } from '../../../../components/kz/Icon';

const AlphabetsExerciseMain = ({ route }) => {
  const navigation = useNavigation();
  const { letterData, index } = route.params;
  const dispatch = useDispatch();
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const { imageError, setImageError, isConnected } = useNetworkImageHandler();
  const progressAnim = useState(new Animated.Value(1))[0];
  const [showModal, setShowModal] = useState(false);
  const [tryAgain, setTryAgain] = useState(false);
  const progressFromRedux = useSelector(
    state =>
      state.alphabetsExerciseReducer.alphabetsExerciseList[index]?.progress,
  );

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(
    Math.min(progressFromRedux || 0, letterData.exercises.length - 1),
  );
  const currentExercise = letterData.exercises[currentExerciseIndex];
  const currentExerciseRef = React.useRef(currentExercise);

  useEffect(() => {
    currentExerciseRef.current = currentExercise;
  }, [currentExercise]);

  const progress = currentExerciseIndex / letterData.exercises.length;

  if (!letterData || !letterData.exercises) {
    return <Text>{Strings.errorInvalidData}</Text>;
  }

  useEffect(() => {
    const progress = (currentExerciseIndex / letterData.exercises.length) * 100;
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [currentExerciseIndex, letterData.exercises.length, progressAnim]);

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStart;
    Voice.onSpeechEnd = onSpeechEnd;
    Voice.onSpeechResults = onSpeechResults;
    Voice.onSpeechError = onSpeechError;

    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const onSpeechStart = e => {
    setIsListening(true);
  };

  const onSpeechEnd = e => {
    setIsListening(false);
  };

  const onSpeechResults = e => {
    if (e.value && e.value.length > 0) {
      const spokenText = e.value[0];
      setRecognizedText(spokenText);
      handleSpeechResults(spokenText);
    }
  };

  const onSpeechError = e => {
    console.log('Speech error: ', e.error);
    setIsListening(false);
    setTryAgain(true);
  };

  // Move between words. Redux is updated outside the state updater
  // (dispatching inside it updates other screens mid-render).
  const goTo = newIndex => {
    if (newIndex < 0 || newIndex > letterData.exercises.length - 1) return;
    setCurrentExerciseIndex(newIndex);
    dispatch(setAlphabetProgress({ index, progress: newIndex }));
    setRecognizedText('');
    setTryAgain(false);
    setImageError(false);
  };
  const handleNext = () => {
    if (currentExerciseIndex >= letterData.exercises.length - 1) {
      // Last word: the letter is finished (gets its star on the A–Z grid).
      dispatch(setAlphabetProgress({ index, progress: letterData.exercises.length }));
      navigation.goBack();
      return;
    }
    goTo(currentExerciseIndex + 1);
  };
  const handleBack = () => goTo(currentExerciseIndex - 1);

  const handleSpeakerPress = async () => {
    try {
      const word = currentExercise.name; // make sure this is defined

      // Safe way - suppress the stop error completely
      // Tts.stop().catch(() => {}); // Ignore any error from stop()

      // Small delay so previous speech actually stops
      await new Promise(resolve => setTimeout(resolve, 150));

      // Speak with inline options (avoid setDefault* methods)
      Tts.speak(word, {
        rate: 0.48, // speed
        pitch: 1.0, // pitch
        // language: 'en-US',   // try 'ur-PK' if needed
      });
    } catch (error) {
      console.error('TTS error:', error);
    }
  };

  const handleSpeechResults = spokenText => {
    let targetPhrase = currentExerciseRef.current.name;
    console.log('🚀 ~ handleSpeechResults ~ targetPhrase:', targetPhrase);

    const normalizedSpokenText = spokenText.toLowerCase().trim();
    const normalizedTargetPhrase = targetPhrase.toLowerCase().trim();

    if (normalizedSpokenText === normalizedTargetPhrase) {
      setShowModal(true);
    } else {
      RNHapticFeedback.trigger('impactHeavy', {
        enableVibrateFallback: true,
        ignoreAndroidSystemSettings: false,
      });
      setTryAgain(true);
    }
  };

  const requestMicrophonePermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Microphone Permission',
            message:
              'App needs access to your microphone to capture your voice.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const startListening = async () => {
    const hasPermission = await requestMicrophonePermission();
    if (!hasPermission) {
      Alert.alert('Permission Denied', 'Microphone access is required.');
      return;
    }
    try {
      setTryAgain(false);
      setRecognizedText('Listening...');
      await Voice.start('en-US');
    } catch (e) {
      console.error(e);
    }
  };

  const stopListening = async () => {
    try {
      await Voice.stop();
    } catch (e) {
      console.error(e);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  const word = currentExercise?.name || '';
  const total = letterData.exercises.length;
  const bars = [16, 30, 44, 26, 52, 34, 20, 40, 24];
  return (
    <View style={styles2.root}>
      <TopBar onBack={goBack} progress={(currentExerciseIndex + 1) / total} caption={`${currentExerciseIndex + 1} of ${total}`} />
      <View style={styles2.pad}>
        <View style={styles2.letterCard}>
          <View style={styles2.blobA} /><View style={styles2.blobB} />
          <Text style={styles2.upper}>{letterData.letter}</Text>
          <Text style={styles2.lower}>{String(letterData.letter).toLowerCase()}</Text>
          <View style={styles2.picture}>
            {hasDrawnPic(word) ? <DrawnPic name={word} size={130} /> : <FastImage
              key={currentExercise?.image}
              defaultSource={images.defaultImg}
              source={imageError || !isConnected ? images.defaultImg : { uri: currentExercise.image }}
              style={styles2.pictureImg}
              onError={() => setImageError(true)}
              resizeMode={FastImage.resizeMode.contain}
            />}
          </View>
        </View>
        <View style={styles2.wordRow}>
          <Hero numberOfLines={1} adjustsFontSizeToFit>{word}</Hero>
          <IconButton icon="speaker" tint={palette.sunSoft} onPress={handleSpeakerPress} accessibilityLabel={`Hear ${word}`} />
        </View>
        {tryAgain ? <Label style={styles2.oops} accessibilityLiveRegion="polite">Oops! Try again. Tap the mic and say it.</Label> : null}
      </View>

      <View style={styles2.micEdge} />
      <View style={[styles2.micPanel, isListening && { backgroundColor: palette.skySoft }]}>
        <View style={styles2.navRow}>
          <IconButton icon="back" onPress={handleBack} accessibilityLabel="Previous word" disabled={currentExerciseIndex === 0} />
          <Pressable
            onPress={toggleListening}
            accessibilityRole="button"
            accessibilityLabel={isListening ? 'Stop listening' : 'Tap and say it'}
            style={[styles2.mic, isListening && styles2.micOn]}>
            <Icon name="speak" size={60} strokeWidth={2.6} color={isListening ? palette.white : palette.ink} />
          </Pressable>
          <IconButton icon="arrow" onPress={handleNext} accessibilityLabel="Next word" />
        </View>
        {isListening ? (
          <View style={styles2.wave}>{bars.map((h, i) => <View key={i} style={[styles2.bar, { height: h }]} />)}</View>
        ) : null}
        <Title>{isListening ? 'Listening…' : 'Tap and say it!'}</Title>
      </View>

      <Modal visible={showModal} animationType="fade" statusBarTranslucent onRequestClose={() => setShowModal(false)}>
        <View style={styles2.success}>
          <LottieView source={require('../../../../assets/lottie/fireworks.json')} autoPlay loop={false} style={StyleSheet.absoluteFill} />
          <Kiddu pose="cheer" size={260} accessibilityLabel="Kiddu cheering" />
          <View style={styles2.stars}>
            <GoldStar size={48} />
            <View style={{ marginBottom: 14 }}><GoldStar size={64} /></View>
            <GoldStar size={48} />
          </View>
          <Text style={styles2.great}>Great job!</Text>
          <BodyLg style={{ color: palette.mintStrong, textAlign: 'center' }}>{`You said "${word}" perfectly!`}</BodyLg>
          <View style={styles2.successBtns}>
            <KZButton title="Next word" icon="arrow" onPress={() => { setShowModal(false); handleNext(); }} />
            <KZButton title="Say it again" variant="ghost" icon="undo" onPress={() => setShowModal(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default AlphabetsExerciseMain;

const styles2 = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.page },
  pad: { paddingHorizontal: 24, paddingTop: 8 },
  blobA: { position: 'absolute', width: 170, height: 170, borderRadius: 85, backgroundColor: 'rgba(255,255,255,0.55)', right: -60, top: -70 },
  blobB: { position: 'absolute', width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.4)', left: -30, bottom: -40 },
  letterCard: { height: 300, borderRadius: 28, backgroundColor: palette.sky, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  upper: { fontFamily: 'Baloo2-ExtraBold', fontSize: 150, lineHeight: 170, color: palette.ink },
  lower: { fontFamily: 'Baloo2-ExtraBold', fontSize: 108, lineHeight: 130, color: palette.white, marginTop: 30 },
  picture: { position: 'absolute', right: 18, bottom: 18, width: 104, height: 104, borderRadius: 32, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', elevation: 3, shadowColor: palette.ink, shadowOpacity: 0.1, shadowRadius: 11, shadowOffset: { width: 0, height: 8 } },
  pictureImg: { width: 92, height: 92, borderRadius: 24 },
  wordRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 20 },
  oops: { textAlign: 'center', color: palette.oopsStrong, marginTop: 10 },
  micEdge: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 266, borderTopLeftRadius: 44, borderTopRightRadius: 44, backgroundColor: palette.sunken },
  micPanel: { position: 'absolute', left: 0, right: 0, bottom: 0, minHeight: 260, justifyContent: 'center', paddingTop: 20, paddingBottom: 36, borderTopLeftRadius: 44, borderTopRightRadius: 44, backgroundColor: palette.white, alignItems: 'center', gap: 12 },
  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'stretch', paddingHorizontal: 24 },
  mic: { width: 132, height: 132, borderRadius: 66, backgroundColor: palette.sky, alignItems: 'center', justifyContent: 'center', borderWidth: 14, borderColor: palette.skySoft },
  micOn: { backgroundColor: palette.skyStrong, borderColor: 'rgba(77,166,255,0.3)' },
  wave: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 52 },
  bar: { width: 9, borderRadius: 9, backgroundColor: palette.sky },
  success: { flex: 1, backgroundColor: palette.mintSoft, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 10 },
  stars: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  great: { fontFamily: 'Baloo2-ExtraBold', fontSize: 48, lineHeight: 54, color: palette.ink },
  successBtns: { alignSelf: 'stretch', gap: 16, marginTop: 24 },
});
