import { motion } from 'framer-motion';

export default function Hero(){
  return (
    <section id="home" className="relative py-20">
      <div className="mx-auto grid w-[92vw] max-w-[1100px] grid-cols-1 gap-7 md:grid-cols-[1.1fr_.9fr] items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-200/50 bg-white/5 px-3 py-2 shadow-goldring">
            Your roadmap to building freedom through digital marketing
          </div>
          <motion.h2
            className="mt-4 text-4xl md:text-6xl font-black leading-[1.05]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            We build <span className="gold-text">profitable funnels</span> and ads that scale your brand.
          </motion.h2>
          <p className="mt-2 max-w-[56ch] text-muted">
            From strategy to creative to analytics, we deliver end‑to‑end growth systems: paid social, SEO, email, and conversion‑first landing pages — all tracked, tested, and tuned.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="btn" href="#contact">Get Proposal</a>
            <a className="btn" href="#work" style={{background:'transparent'}}>See Case Studies</a>
          </div>
          <div className="mt-3 text-sm text-muted">
            <span>✓ 90‑day strategic plan</span> • <span>✓ Transparent reporting</span> • <span>✓ Fixed‑fee or performance</span>
          </div>
        </div>
        <motion.div
          className="card relative aspect-[16/10] overflow-hidden rounded-2xl border border-yellow-200/30 shadow-goldring"
          role="img"
          aria-label="Brand mockup area with gold glow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="absolute inset-x-0 bottom-3 mx-auto w-max rounded-full border border-yellow-200/50 bg-white/5 px-3 py-1 text-sm">
            Logo Placeholder
          </div>
        </motion.div>
      </div>
    </section>
  );
}
