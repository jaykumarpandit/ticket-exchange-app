// Your hosted web app URL
// For Android emulator testing with local backend: use http://10.0.2.2:3000
// For physical device: use your computer's IP (e.g. http://192.168.1.x:3000)
// For production: use your deployed URL (e.g. https://yourapp.vercel.app)
const getWebAppUrl = () => {
  // @ts-ignore - Expo injects at build time
  const url = process.env.EXPO_PUBLIC_WEB_APP_URL;
  if (url) return url;
  // Default: Android emulator local dev
  return 'http://10.0.2.2:3000';
};

export const WEB_APP_URL = getWebAppUrl();
