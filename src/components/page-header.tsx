export function PageHeader({ title, desc, children }: { title: string; desc: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[26px] font-bold leading-9">{title}</h1>
        <p className="mt-1 text-sm text-neutral-600">{desc}</p>
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

export function NotConfigured() {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm">
      Supabase가 연결되지 않았습니다. <code>web/.env.example</code>을 <code>.env.local</code>로 복사하고 값을 채워주세요.
    </div>
  );
}

export const btn = "min-h-10 rounded-lg border border-neutral-300 bg-white px-3.5 text-[13px] disabled:opacity-50";
export const btnPrimary = "min-h-10 rounded-lg bg-blue-600 px-3.5 text-[13px] font-medium text-white disabled:opacity-50";
