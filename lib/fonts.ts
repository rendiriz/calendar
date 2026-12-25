import { Inter } from 'next/font/google';
import localFont from 'next/font/local';

export const fontHeading = localFont({
  src: './slopsans/SlopSans.woff2',
  variable: '--font-heading',
  display: 'swap',
});

export const fontSans = Inter({
  style: ['normal'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});
