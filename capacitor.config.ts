
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.smartmocktest.app',
  appName: 'Smart Mock Test',
  webDir: 'out',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
    // Point to your hosted URL if you don't want to use static export
    // url: 'https://your-app-url.web.app',
    // cleartext: true
  }
};

export default config;
