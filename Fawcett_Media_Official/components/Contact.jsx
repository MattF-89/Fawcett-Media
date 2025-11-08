import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact(){
  const [status, setStatus] = useState('idle');
  const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID || 'your_form_id';

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('loading');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      });
      if (res.ok) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (err){
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-16">
      <div className="mx-auto w-[92vw] max-w-[1100px]">
        <h3 className="text-2xl font-extrabold">Let’s build your growth plan</h3>
        <p className="text-muted mb-6">Tell us about your goals. We’ll reply within 1 business day.</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.1fr_.9fr]">
          <motion.form
            className="card p-5"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <input required name="name" placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-[#0f1217] px-4 py-3 text-white" />
            <input required name="_replyto" type="email" placeholder="Email" className="w-full rounded-xl border border-white/10 bg-[#0f1217] px-4 py-3 text-white mt-3" />
            <input name="company" placeholder="Company (optional)" className="w-full rounded-xl border border-white/10 bg-[#0f1217] px-4 py-3 text-white mt-3" />
            <textarea required name="message" placeholder="What do you want to achieve in the next 90 days?" className="w-full min-h-[140px] rounded-xl border border-white/10 bg-[#0f1217] px-4 py-3 text-white mt-3" />
            <button type="submit" className="btn mt-3">Send Message</button>
            {status === 'loading' && <p className="mt-2 text-sm text-muted">Sending…</p>}
            {status === 'sent' && <p className="mt-2 text-sm text-green-400">Thanks! Your message was sent.</p>}
            {status === 'error' && <p className="mt-2 text-sm text-red-400">Something went wrong. Please email us directly.</p>}
            {/* Formspree routing to your email happens on their dashboard for form id */}
          </motion.form>
          <motion.div
            className="card p-5"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <strong>Why clients choose us</strong>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted">
              <li>Senior strategy, not junior busywork</li>
              <li>Fast design & dev sprints</li>
              <li>Honest reporting with clear KPIs</li>
              <li>Black & gold brand system ready to roll</li>
            </ul>
            <div className="mt-3 text-sm text-muted">Prefer chat? <a href="#" aria-label="Open chat link">Open chat</a> or call <a href="tel:+441234567890">+44 1234 567 890</a>.</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
