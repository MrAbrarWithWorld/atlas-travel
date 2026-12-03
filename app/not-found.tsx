import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-atlas-bg flex flex-col items-center justify-center px-6 py-16 text-center">
      <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true" style={{ marginBottom: 28 }}>
        <circle cx="60" cy="60" r="52" fill="none" stroke="#3a3228" strokeWidth="2" />
        <circle cx="60" cy="60" r="38" fill="none" stroke="#c9a96e" strokeWidth="1.5" opacity="0.55" />
        <path d="M60 22 L70 60 L60 98 L50 60 Z" fill="#c9a96e" opacity="0.9" />
        <path d="M22 60 L60 50 L98 60 L60 70 Z" fill="#e8c994" opacity="0.55" />
        <circle cx="60" cy="60" r="5" fill="#14110d" stroke="#e8c994" strokeWidth="2" />
      </svg>
      <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", color: "#c9a96e", marginBottom: 14 }}>404 · PAGE NOT FOUND</p>
      <h1 className="font-serif text-5xl text-atlas-gold-light font-semibold mb-4">This page missed its connection.</h1>
      <p className="text-atlas-text-muted text-lg mb-10 max-w-xl">
        The page you are looking for has moved or never existed. The good news: unlike a missed lead,
        this one is easy to rescue — start from any of these.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/contact?service=free-audit" className="px-6 py-3 rounded-full bg-atlas-gold text-atlas-bg font-semibold hover:bg-atlas-gold-light transition-colors">
          Get my free missed-lead audit
        </Link>
        <Link href="/services" className="px-6 py-3 rounded-full border border-atlas-border text-atlas-text-muted hover:border-atlas-gold/40 hover:text-atlas-text transition-colors">
          What we build
        </Link>
        <Link href="/" className="px-6 py-3 rounded-full border border-atlas-border text-atlas-text-muted hover:border-atlas-gold/40 hover:text-atlas-text transition-colors">
          Go home
        </Link>
      </div>
      <p className="text-atlas-text-muted" style={{ fontSize: 13, marginTop: 44 }}>
        Atlas AI Technologies · ATLAS AI TECHNOLOGIES, Ontario · <a href="mailto:support@getatlas.ca" style={{ color: "#e8c994" }}>support@getatlas.ca</a>
      </p>
    </div>
  );
}
