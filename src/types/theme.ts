export type ThemeType = 'light' | 'dark' | 'orange';

export interface ThemeContextType {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

export interface SettingsType {
  siteName: string;
  siteDescription: string;
  timezone: string;
  language: string;
  theme: ThemeType;
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  twoFactorAuth: boolean;
  sessionTimeout: string;
  allowMultipleSessions: boolean;
  passwordPolicy: string;
  apiRateLimit: string;
  maxUploadSize: string;
  enableLogging: boolean;
  logLevel: string;
  backupFrequency: string;
  backupRetention: string;
}
