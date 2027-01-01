import Link from "next/link"

export function FooterLinks() {
  return (
    <footer className="flex flex-col items-center justify-center gap-2 text-xs text-white/60">
      <div className="flex items-center gap-4">
        <Link href={process.env.GALLERY_STATIC_EXPORT === "1" ? "#privacy" : "/privacy"} className="transition-colors hover:text-white">
          Privacy Policy
        </Link>
        <span className="text-white/30">•</span>
        <Link href={process.env.GALLERY_STATIC_EXPORT === "1" ? "#terms" : "/terms"} className="transition-colors hover:text-white">
          Terms & Conditions
        </Link>
      </div>
      <p className="text-white/40">Independent interface template</p>
    </footer>
  )
}
