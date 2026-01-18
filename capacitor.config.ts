import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sparklearning.app',
  appName: 'Spark Learning',
  webDir: 'out',
  server: {
    url: 'https://studio-4752580547-6c2ed.web.app',
    androidScheme: 'https',
    iosScheme: 'capacitor',
    cleartext: false,
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      duration: 2000,
    },
  },
};

export default config;
