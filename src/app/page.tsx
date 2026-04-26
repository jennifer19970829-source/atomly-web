/**
 * Home Page
 *
 * Marketing landing + entry to feed.
 * Future Tier 4: detect signed-in users and redirect to /feed.
 */
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 py-12 max-w-app mx-auto">
      {/* Brand */}
      <div className="text-center space-y-3 mb-12">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
          Atomly<span className="text-indigo">.</span>
        </h1>
        <p className="text-lg text-grey-1 italic">
          原則的原子。從每日新聞萃取永恆的思考工具。
        </p>
      </div>

      {/* Status badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-light text-indigo-dark text-sm font-medium mb-6">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo" />
        </span>
        Building in public · Phase 1 in progress
      </div>

      {/* Tagline */}
      <div className="max-w-md text-center space-y-2 mb-10">
        <p className="text-grey-1 leading-relaxed">
          每天淹沒在資訊裡、卻沒有工具把<strong className="text-black">短暫的事件</strong>萃取成<strong className="text-black">永恆的思考框架</strong>？
        </p>
        <p className="text-grey-1 leading-relaxed">
          Atomly 把新聞當作練習 mental models 的素材庫——
          每篇 piece = 一個永恆原則的時事示範。
        </p>
      </div>

      {/* Primary CTA: Today's atoms */}
      <Link
        href="/feed"
        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-black text-white font-semibold hover:bg-indigo-dark transition-colors text-base mb-3"
      >
        查看今日 atoms
        <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </Link>

      {/* Secondary: prototype demo */}
      <a
        href="https://atomly-roan.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-grey-1 hover:text-indigo underline-offset-2 hover:underline"
      >
        或試玩 v0.4 互動式 prototype demo
      </a>

      <p className="mt-2 text-xs text-grey-2">手機體驗最佳</p>

      {/* Footer */}
      <footer className="mt-24 pt-6 border-t border-grey-3 text-xs text-grey-2 text-center w-full max-w-md">
        <p>v0 · Built solo · Mobile-first</p>
        <p className="mt-1">
          atomly.app · 2026 ·{' '}
          <Link href="/auth/sign-in" className="hover:text-indigo">
            登入
          </Link>
        </p>
      </footer>
    </main>
  );
}
