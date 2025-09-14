import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';

export function HelloWave() {


  return (

  <Image
    source={require('@/assets/images/8679806_login_box_icon.png')}
    style={styles.reactLogo} />


  );
}

const styles = StyleSheet.create({
  reactLogo: {
    height: 40,
    width: 40,
    left: 10,
    position: 'absolute',

  },
});
