import { motion } from 'framer-motion';

export default function Work(){
  return (
    <section id="work" className="py-16">
      <div className="mx-auto w-[92vw] max-w-[1100px]">
        <h3 className="text-2xl font-extrabold">Selected work</h3>
        <p className="text-muted mb-6">Three fast snapshots — replace with your own before/after metrics.</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.2fr_.8fr]">
          <motion.div
            className="card aspect-[16/10] rounded-2xl border border-yellow-200/30 shadow-goldring"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
          <div className="grid gap-4">
            {[
              { t: 'eCom Apparel', d: '3.2× ROAS on Meta in 45 days via creative sprints and landing page tweaks.'},
              { t: 'Local Services', d: 'Leads +118% and CPA −34% after GA4 fixes, offer testing, and call tracking.'},
              { t: 'B2B SaaS', d: 'Trial→Paid up 21% after onboarding emails & pricing page CRO.'}
            ].map((c, i) => (
              <motion.div key={i}
                className="card p-5"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.08 * i }}
              >
                <strong>{c.t}</strong>
                <p className="text-muted mt-1">{c.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { n: '+118%', l: 'Leads' },
            { n: '−34%', l: 'Cost / Lead' },
            { n: '3.2×', l: 'ROAS' },
            { n: '21%', l: 'More Conversions' }
          ].map((s, i) => (
            <motion.div key={i}
              className="card p-4 text-center"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 * i }}
            >
              <div className="text-2xl font-black gold-text">{s.n}</div>
              <div className="text-muted">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
