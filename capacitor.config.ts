import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yourname.tdg',
  appName: 'TDG',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
