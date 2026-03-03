# Ticket Exchange – Android App

A React Native (Expo) wrapper that displays your hosted web app in a WebView. Users interact with your full web UI inside the native app.

## Setup

1. **Set your web app URL**

   Copy `.env.example` to `.env` and set `EXPO_PUBLIC_WEB_APP_URL`:
   - Android emulator + local dev: `http://10.0.2.2:3000`
   - Physical device: `http://YOUR_COMPUTER_IP:3000`
   - Production: `https://your-deployed-app.com`

2. **Update backend CORS** (when using local dev)

   In `ticket-exchange-backend/.env`, add your WebView origin to `FRONTEND_URL`:
   ```
   FRONTEND_URL=http://localhost:3000,http://10.0.2.2:3000
   ```

3. **Run the app**

   ```bash
   npm run android
   ```

## Scripts

- `npm run android` – Run on Android emulator/device
- `npm run ios` – Run on iOS simulator
- `npm run web` – Run in web browser
