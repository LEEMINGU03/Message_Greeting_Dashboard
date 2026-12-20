import { PageHeader, btn, btnPrimary } from "@/components/page-header";

const POSITIONS = [1, 2, 3, 4, 5, 6];
const LINES = [
  { key: "l1", label: "제목" },
  { key: "l2", label: "헤드" },
  { key: "l3", label: "본문" },
];

// 뼈대: 화면 구성만. 수집 요청·문안 생성은 다음 단계에서 서버 함수로 연결.
export default function GeneratePage() {
  return (
    <>
      <PageHeader title="새 카카오 메시지" desc="기획전 랜딩 URL 6개를 넣으면 분석 → 문안 3줄이 자동 생성됩니다.">
        <label className="flex items-center gap-2 text-[13px] text-neutral-600">
          발송일 <input type="date" className="min-h-10 rounded-lg border border-neutral-300 bg-white px-2.5" />
        </label>
        <button className={btnPrimary} disabled>
          전체 분석 & 생성
        </button>
      </PageHeader>

      <div className="flex flex-col gap-4">
        {POSITIONS.map((n) => (
          <article key={n} className="flex flex-col gap-4 rounded-xl border border-neutral-200 bg-white p-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">
                {n}
              </span>
              <label className="flex flex-[1_1_280px] items-center gap-2 text-xs text-neutral-600">
                URL
                <input
                  type="url"
                  placeholder="https://wch.eqlstore.com/event/…"
                  className="min-h-10 min-w-0 flex-1 rounded-lg border border-neutral-300 px-3 text-[13px] text-neutral-900"
                />
              </label>
              <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600">비어 있음</span>
            </div>
            <div className="flex flex-col gap-2">
              {LINES.map(({ key, label }) => (
                <div key={key} className="flex items-baseline gap-2.5 rounded-lg border border-neutral-200 px-3 py-2.5">
                  <span className="min-w-11 text-xs text-neutral-500">{label}</span>
                  <span className="flex-1 text-sm text-neutral-400">—</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              <button className={btn} disabled>재생성</button>
              <button className={btn} disabled>복사</button>
              <button className={btnPrimary} disabled>승인 → 아카이브</button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
