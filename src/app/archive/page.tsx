import { Suspense } from "react";
import { NotConfigured, PageHeader } from "@/components/page-header";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { ArchiveRow } from "@/lib/types";

const ORIGIN_LABEL: Record<ArchiveRow["origin"], string> = { history: "기존", ai: "AI", ai_edited: "AI + 수정" };

export default function ArchivePage() {
  return (
    <>
      <PageHeader title="문안 아카이브" desc="승인된 문안과 기존 히스토리가 쌓이고, 다음 생성 때 예시·스타일 규칙으로 쓰입니다." />
      <Suspense fallback={<p className="text-sm text-neutral-500">불러오는 중…</p>}>
        <ArchiveTable />
      </Suspense>
    </>
  );
}

async function ArchiveTable() {
  if (!isSupabaseConfigured) return <NotConfigured />;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("copy_archive")
    .select("*")
    .order("send_date", { ascending: false, nullsFirst: false })
    .order("position")
    .limit(100)
    .returns<ArchiveRow[]>();

  if (error) return <p className="text-sm text-red-700">불러오기 실패: {error.message}</p>;
  if (!data.length) return <p className="text-sm text-neutral-500">아직 아카이브된 문안이 없습니다.</p>;

  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
      <table className="w-full min-w-[900px] text-left text-[13px] leading-5">
        <thead className="bg-stone-50 text-xs text-neutral-600">
          <tr>
            <th scope="col" className="w-[11%] p-3 font-medium">발송일</th>
            <th scope="col" className="w-[5%] p-3 font-medium">#</th>
            <th scope="col" className="w-[10%] p-3 font-medium">유형</th>
            <th scope="col" className="w-[10%] p-3 font-medium">브랜드</th>
            <th scope="col" className="w-[24%] p-3 font-medium">제목 (L1)</th>
            <th scope="col" className="w-[28%] p-3 font-medium">헤드라인 (L2)</th>
            <th scope="col" className="w-[12%] p-3 font-medium">출처</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.id} className="border-t border-neutral-200 align-top">
              <td className="p-3 text-neutral-600">{r.send_date ?? "—"}</td>
              <td className="p-3">{r.position}</td>
              <td className="p-3">{r.tag ?? "—"}</td>
              <td className="p-3">{r.brand ?? "—"}</td>
              <th scope="row" className="p-3 font-bold">{r.l1}</th>
              <td className="p-3">{r.l2}</td>
              <td className="p-3">
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs">{ORIGIN_LABEL[r.origin]}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
