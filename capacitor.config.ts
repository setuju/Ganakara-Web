import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'net.saturumah.ganakara',
  appName: 'Ganakara',
  webDir: 'public',
  server: {
    url: 'https://ganakara-web.vercel.app',
    cleartext: true
  }
};

export default config;
