import Link from 'next/link';

export default function Navbar(){
  return (
    <header className="sticky top-0 z-50 border-b border-yellow-200/20 backdrop-blur-md bg-black/50">
      <div className="mx-auto w-[92vw] max-w-[1100px] flex items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <div aria-label="Fawcett Media logo" className="gold-ring grid h-11 w-11 place-items-center rounded-xl border border-yellow-200/50 text-black font-extrabold"
               style={{background: 'conic-gradient(from 210deg, var(--goldA), var(--goldB), var(--goldA), var(--goldB))'}}>
            FM
          </div>
          <h1 className="m-0 text-lg font-bold">Fawcett Media</h1>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="#services" className="hover:opacity-100 opacity-90">Services</Link>
          <Link href="#work" className="hover:opacity-100 opacity-90">Work</Link>
          <Link href="#testimonials" className="hover:opacity-100 opacity-90">Proof</Link>
          <Link href="#contact" className="hover:opacity-100 opacity-90">Contact</Link>
          <Link href="#contact" className="btn">Book a Free Call</Link>
        </nav>
      </div>
    </header>
  );
}
