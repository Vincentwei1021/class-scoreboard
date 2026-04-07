import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
        <span>&copy; 2026 ToolboxLite</span>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-gray-600 transition-colors py-3 min-h-[44px] inline-flex items-center">
            隐私政策
          </Link>
          <Link href="/terms" className="hover:text-gray-600 transition-colors py-3 min-h-[44px] inline-flex items-center">
            服务条款
          </Link>
        </div>
      </div>
      {/* AdSense placeholder */}
      <div className="max-w-7xl mx-auto px-4 pb-4">
        <ins
          className="adsbygoogle block"
          data-ad-client="ca-pub-5881105388002876"
          data-ad-slot="auto"
          data-ad-format="auto"
          data-full-width-responsive="true"
          style={{ display: "block", minHeight: "90px", background: "transparent" }}
        />
      </div>
    </footer>
  );
}
