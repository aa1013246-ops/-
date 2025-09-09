export default function SocialLinks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-5">وسائل التواصل</h2>
      <div className="flex items-center gap-5 text-neutral-700">
        <a href="https://www.instagram.com/gbr.kw" target="_blank" rel="noopener" className="hover:text-amber-600" aria-label="Instagram">Instagram</a>
        <a href="https://twitter.com/gold_bkw" target="_blank" rel="noopener" className="hover:text-amber-600" aria-label="Twitter">Twitter</a>
        <a href="https://www.tiktok.com/@gbr.kw" target="_blank" rel="noopener" className="hover:text-amber-600" aria-label="TikTok">TikTok</a>
        <a href="tel:+96566023227" className="hover:text-amber-600" aria-label="Phone">+96566023227</a>
        <a href="mailto:g.b.r.kw@outlook.com" className="hover:text-amber-600" aria-label="Email">g.b.r.kw@outlook.com</a>
      </div>
    </section>
  );
}
