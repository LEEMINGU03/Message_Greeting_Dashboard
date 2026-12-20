import { Suspense } from "react";
import { NotConfigured, PageHeader } from "@/components/page-header";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { Source, SourceStatus } from "@/lib/types";

const STATUS: Record<SourceStatus, { label: string; cls: string }> = {
  needs_api: { label: "API 확인 필요", cls: "bg-amber-50 text-amber-800" },
  active: { label: "사용 중", cls: "bg-green-50 text-green-800" },
  blocked: { label: "차단됨", cls: "bg-red-50 text-red-800" },
  disabled: { label: "꺼짐", cls: "bg-neutral-100 text-neutral-600" },
};

export default function SourcesPage() {
  return (
    <>
      <PageHeader title="사이트 설정" desc="사이트별 기획전 API 규칙입니다. 등록된 도메인의 URL은 이 규칙으로 자동 수집됩니다." />
      <Suspense fallback={<p className="text-sm text-neutral-500">불러오는 중…</p>}>
        <SourcesTable />
      </Suspense>
    </>
  );
}

async function SourcesTable() {
  if (!isSupabaseConfigured) return <NotConfigured />;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("sources")
    .select("id, name, domain, url_pattern, status, daily_limit, last_tested_at")
    .order("name")
    .returns<Source[]>();

  if (error) return <p className="text-sm text-red-700">불러오기 실패: {error.message}</p>;
  if (!data.length) return <p className="text-sm text-neutral-500">등록된 사이트가 없습니다.</p>;

  return (
    <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
      <table className="w-full min-w-[820px] text-left text-[13px] leading-5">
        <thead className="bg-stone-50 text-xs text-neutral-600">
          <tr>
            <th scope="col" className="w-[14%] p-3 font-medium">사이트</th>
            <th scope="col" className="w-[22%] p-3 font-medium">도메인</th>
            <th scope="col" className="w-[20%] p-3 font-medium">URL 규칙</th>
            <th scope="col" className="w-[16%] p-3 font-medium">상태</th>
            <th scope="col" className="w-[16%] p-3 font-medium">마지막 테스트</th>
            <th scope="col" className="w-[12%] p-3 font-medium">하루 상한</th>
          </tr>
        </thead>
        <tbody>
          {data.map((s) => (
            <tr key={s.id} className="border-t border-neutral-200 align-top">
              <th scope="row" className="p-3 font-bold">{s.name}</th>
              <td className="p-3">{s.domain}</td>
              <td className="p-3 font-mono text-xs">{s.url_pattern}</td>
              <td className="p-3">
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS[s.status].cls}`}>
                  {STATUS[s.status].label}
                </span>
              </td>
              <td className="p-3 text-neutral-600">{s.last_tested_at?.slice(0, 10) ?? "—"}</td>
              <td className="p-3">{s.daily_limit}회</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
