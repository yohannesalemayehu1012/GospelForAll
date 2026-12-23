
export type ColorScheme = 'dark' | 'light';

export interface SiteConfig {
  name: string;
  logoPath: string;
  enableSeries: boolean;
  enableTimeline: boolean;
  enableMap: boolean;
  primaryColor: string;
  defaultColorScheme: ColorScheme;
}

export const defaultSiteConfig: SiteConfig = {
  name: 'Jesus is Lord',
  logoPath: '/icon.png',
  enableSeries: true,
  enableTimeline: true,
  enableMap: false,
  primaryColor: '#D6A84B',
  defaultColorScheme: 'dark',
};
