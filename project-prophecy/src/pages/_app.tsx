import type { AppProps } from 'next/app';
import { fonts } from '@/styles/theme';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div style={{ fontFamily: fonts.primary }}>
      <Component {...pageProps} />
    </div>
  );
}
