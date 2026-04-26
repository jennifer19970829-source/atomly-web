import { Suspense } from 'react';

function CheckEmailContent({ email }: { email: string }) {
  return (
    <main className="min-h-dvh flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-sm text-center space-y-6">
        {/* Brand */}
        <a href="/" className="inline-block">
          <h1 className="text-3xl font-bold tracking-tight">
            Atomly<span className="text-indigo">.</span>
          </h1>
        </a>

        {/* Email icon */}
        <div className="text-6xl">📧</div>

        {/* Message */}
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">查看妳的信箱</h2>
          <p className="text-grey-1 text-sm leading-relaxed">
            我們已經寄了登入連結到
            <br />
            <strong className="text-black">{email || '妳的 Email'}</strong>
          </p>
          <p className="text-xs text-grey-2">
            點信中的連結 = 自動登入。連結 1 小時內有效。
          </p>
        </div>

        {/* Helper */}
        <div className="pt-6 border-t border-grey-3 space-y-2 text-xs text-grey-2">
          <p>沒收到？</p>
          <ul className="space-y-1">
            <li>• 看 spam / 垃圾信件夾</li>
            <li>• 確認 email 拼對了（不對的話從頭來）</li>
            <li>• 寄件人是 hi@atomly.app</li>
          </ul>
        </div>

        <p className="text-sm">
          <a href="/auth/sign-in" className="text-indigo hover:text-indigo-dark">
            ← 重新輸入 email
          </a>
        </p>
      </div>
    </main>
  );
}

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckEmailContent email={email || ''} />
    </Suspense>
  );
}
