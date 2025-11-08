import { motion } from 'framer-motion';

export default function Testimonials(){
  return (
    <section id="testimonials" className="py-16">
      <div className="mx-auto w-[92vw] max-w-[1100px]">
        <h3 className="text-2xl font-extrabold">Clients, on the record</h3>
        <p className="text-muted mb-6">Swap these with real quotes. Social proof reduces risk and speeds decisions.</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { q: '“FM delivered a stunning landing page and our best quarter ever.”', p: '— Alex R., Apparel Director'},
            { q: '“Clear reporting, quick iterations, great creative. Feels like an in‑house team.”', p: '— Priya T., SaaS Founder'},
            { q: '“They fixed our tracking, then the leads doubled. Simple as that.”', p: '— Dan W., Services Owner'}
          ].map((t, i) => (
            <motion.div key={i}
              className="card p-5"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08 * i }}
            >
              <div className="italic text-gray-100">{t.q}</div>
              <div className="mt-2 text-muted">{t.p}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
