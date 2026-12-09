/// <reference types="expo/types" />

declare module '*.css';

import 'react-native';

declare module 'react-native' {
  interface PressableStateCallbackType {
    hovered?: boolean;
  }
}
