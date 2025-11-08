import { motion } from 'framer-motion';

const Item = ({title, children, delay=0}) => (
  <motion.div
    className="card p-5"
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
  >
    <h3 className="mb-1 text-lg font-semibold">{title}</h3>
    <p className="text-muted m-0">{children}</p>
  </motion.div>
);

export default function Services(){
  return (
    <section id="services" className="py-16">
      <div className="mx-auto w-[92vw] max-w-[1100px]">
        <h3 className="text-2xl font-extrabold">What we do</h3>
        <p className="text-muted mb-6">Full‑stack digital marketing, packaged clearly. Start lean, scale fast.</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Item title="Paid Social & Search" delay={0.05}>ROI‑driven Meta, TikTok, YouTube, and Google Ads. Creative testing, audiences, and budgets you can trust.</Item>
          <Item title="High‑Converting Websites" delay={0.1}>Landing pages and mini‑sites engineered for speed and conversion. Modern design, analytics‑ready.</Item>
          <Item title="Content & Email" delay={0.15}>Magnetic content + lifecycle email flows that nurture, convert, and increase LTV.</Item>
          <Item title="SEO Foundations" delay={0.2}>Technical fixes, on‑page optimization, and content architecture for long‑term organic growth.</Item>
          <Item title="Analytics & CRO" delay={0.25}>Tracking with GA4, Pixels, and server‑side events. A/B tests to remove friction and boost CVR.</Item>
          <Item title="Brand & Creatives" delay={0.3}>Black & gold visual language with clean typography and motion to elevate your perception.</Item>
        </div>
      </div>
    </section>
  );
}
