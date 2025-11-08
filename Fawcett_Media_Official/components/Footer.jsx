export default function Footer(){
  return (
    <footer className="border-t border-yellow-200/20 py-10 text-muted">
      <div className="mx-auto flex w-[92vw] max-w-[1100px] flex-wrap items-center justify-between gap-3">
        <div>© Fawcett Media 2025</div>
        <div className="flex gap-4">
          <a href="#top">Back to top</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
