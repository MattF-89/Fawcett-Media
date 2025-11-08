import '../styles/globals.css';
import { useEffect } from 'react';
import Analytics from '../components/Analytics';
import LoadingOverlay from '../components/LoadingOverlay';

export default function MyApp({ Component, pageProps }){
  useEffect(() => {
    // Optional: any client init
  }, []);

  return (
    <>
      <LoadingOverlay />
      <Analytics />
      <Component {...pageProps} />
    </>
  );
}
