export type Language = 'en' | 'bn' | 'ar';
export type ThemeMode = 'light' | 'dark';
export type MadhhabType = 'shafi' | 'hanafi' | 'maliki' | 'hanbali' | 'jafari';

export type CalculationMethodId =
  | 'MuslimWorldLeague'
  | 'Egyptian'
  | 'Karachi'
  | 'UmmAlQura'
  | 'Dubai'
  | 'Qatar'
  | 'Kuwait'
  | 'Singapore'
  | 'NorthAmerica'
  | 'Tehran';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PrayerAdjustments {
  fajr?: number;
  sunrise?: number;
  dhuhr?: number;
  asr?: number;
  maghrib?: number;
  isha?: number;
}

export interface PrayerSchedule {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
  currentPrayer: string;
  nextPrayer: string;
  isManuallyAdjusted: boolean;
}

export interface ZakatInput {
  goldGrams: number;
  silverGrams: number;
  goldPricePerGram: number;
  silverPricePerGram: number;
  cash: number;
  bankSavings: number;
  investments: number;
  businessInventory: number;
  receivables: number;
  liabilities: number;
  nisabStandard: 'silver' | 'gold';
}

export interface ZakatResult {
  totalAssets: number;
  totalLiabilities: number;
  netZakatableWealth: number;
  nisabThreshold: number;
  isEligible: boolean;
  estimatedZakat: number;
}

export interface HisnulCategory {
  id: string;
  titleEn: string;
  titleBn: string;
  titleAr: string;
  icon: string;
  duaCount: number;
}

export interface DuaItem {
  id: string;
  categoryId: string;
  titleEn: string;
  titleBn: string;
  arabic: string;
  transliterationBn: string;
  meaningBn: string;
  meaningEn: string;
  reference: string;
  recommendedCount?: number;
}
