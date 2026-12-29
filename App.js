import React, { useCallback, useState } from 'react';
import { Platform } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import Router from './src/routes/router';
import themes from './src/style/themes'
import LoadingScreen from './src/components/Loading/LoaderScreen';

import { ToastProvider } from 'react-native-toast-notifications'
import { MusicProvider } from './src/contexts/music';
import { ConnectionProvider } from './src/contexts/connection';
import { SearchProvider } from './src/contexts/search';

if (Platform.OS === 'android') {
  SplashScreen.setOptions({ duration: 0 });
  SplashScreen.preventAutoHideAsync().catch(() => {});
}

export default function App() {
  const [loading, setLoading] = useState(Platform.OS === 'android');
  const openCatalog = useCallback(() => setLoading(false), []);

  return (
    <ToastProvider
      placement='bottom'
      style={{ bottom: '5%' }}
      duration={3500}
      animationDuration={200}
      animationType='zoom-in'
      dangerColor={themes.dark.toastColor.danger}
      warningColor={themes.dark.toastColor.warning}
      successColor={themes.dark.toastColor.success}
      normalColor={themes.dark.toastColor.normal}
    >
      <MusicProvider>
        <ConnectionProvider>
          <SearchProvider>
            {loading ? <LoadingScreen onFinish={openCatalog} /> : <Router />}
          </SearchProvider>
        </ConnectionProvider>
      </MusicProvider>
    </ToastProvider>
  )
}
