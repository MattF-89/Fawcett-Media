import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Work from '../components/Work';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home(){
  return (
    <>
      <Head>
        <title>Fawcett Media — Digital Marketing</title>
        <meta name="description" content="Fawcett Media: results‑driven digital marketing. Paid ads, content, SEO, funnels, and analytics — built for growth."/>
        <meta property="og:title" content="Fawcett Media — Digital Marketing" />
        <meta property="og:description" content="Paid ads, content, SEO, funnels, and analytics — built for growth." />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Work />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
