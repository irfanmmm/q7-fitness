import { NativeModules } from 'react-native';

const { InstalledApps } = NativeModules;

const apps = [
  'com.google.android.apps.nbu.paisa.user',
  'com.phonepe.app',
  'in.amazon.mShop.android.shopping',
  'net.one97.paytm',
];

export const checkPaymentApps = async () => {
  try {
    for (const app of apps) {
      const response = await InstalledApps.checkPaymentApp(app);
      if (response?.isInstalled) {
        
        return response.packageName;
      }
    }
    return apps;
  } catch (error) {
    console.error('Error:', error);
  }
};
