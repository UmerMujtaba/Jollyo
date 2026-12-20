import { Avatar } from '../../kz/Avatar';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useSelector } from 'react-redux';

import { soundAssets } from '../../../constants';
import { useSound } from '../../../hooks';
import { IconButton, Title } from '../../kz';
import { palette, space } from '../../../theme';

/**
 * Screen header in the new design: round back button, big friendly title,
 * optional speaker / help button on the right. Same props as before.
 */
export const CustomAppBar = ({
  title, back, questionMark, onQuestionPress, onSpeakerPress, speaker, onBackPress,
  notification, cont, textProp, right: rightSlot,
}) => {
  const { avatar, gender } = useSelector(state => state.userReducer);
  const playSound = useSound(soundAssets.click);
  const right = () => {
    if (playSound) playSound();
    if (speaker) onSpeakerPress && onSpeakerPress();
    else onQuestionPress && onQuestionPress();
  };
  // Design top bar: round back button, title on the left, optional pill/button on the right.
  return (
    <View style={[styles.container, cont]}>
      {back ? <IconButton icon="back" round onPress={onBackPress} accessibilityLabel="Go back" /> : null}
      <View style={styles.center}>
        {title ? <Title style={[styles.title, textProp]} numberOfLines={1} accessibilityRole="header">{title}</Title> : null}
        {notification ? <Avatar avatar={avatar} gender={gender} size={72} /> : null}
      </View>
      {rightSlot || null}
      {questionMark ? (
        <IconButton icon="speaker" tint={speaker ? palette.sunSoft : undefined} onPress={right} accessibilityLabel={speaker ? 'Hear it' : 'Help'} />
      ) : null}
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 20, paddingVertical: space.sm },
  center: { flex: 1, alignItems: 'flex-start' },
  title: { fontSize: 20, lineHeight: 26 },
  avatar: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderColor: palette.white, backgroundColor: palette.mintSoft },
});
