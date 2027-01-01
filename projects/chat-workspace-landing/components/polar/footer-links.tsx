import Link from "next/link"

export function FooterLinks() {
  const isStaticGalleryPreview = Boolean(process.env.NEXT_PUBLIC_GALLERY_BASE_PATH)

  return (
    <footer className="flex flex-col items-center justify-center gap-2 text-xs text-white/60">
      <div className="flex items-center gap-4">
        {isStaticGalleryPreview ? (
          <a href="#privacy" className="transition-colors hover:text-white">
            Privacy Policy
          </a>
        ) : (
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
        )}
        <span className="text-white/30">•</span>
        {isStaticGalleryPreview ? (
          <a href="#terms" className="transition-colors hover:text-white">
            Terms & Conditions
          </a>
        ) : (
          <Link href="/terms" className="transition-colors hover:text-white">
            Terms & Conditions
          </Link>
        )}
      </div>
      <p className="text-white/40">Independent interface template</p>
    </footer>
  )
}
