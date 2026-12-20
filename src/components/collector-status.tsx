import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function CollectorStatus() {
  if (!isSupabaseConfigured) {
    return <StatusBox dot="bg-neutral-300" title="Supabase 미연결" detail=".env.local 설정 필요" />;
  }

  // 온라인 판정(신호 2분 이내)은 DB 뷰 collector_status에서 한다
  const supabase = await createClient();
  const { data } = await supabase.from("collector_status").select("online").eq("online", true).limit(1);

  return data?.length ? (
    <StatusBox dot="bg-green-600" title="수집기 온라인" detail="내 PC" />
  ) : (
    <StatusBox dot="bg-red-500" title="수집기 오프라인" detail="새 URL은 “수집 대기”로 남습니다" />
  );
}

export function StatusBox({ dot, title, detail }: { dot: string; title: string; detail?: string }) {
  return (
    <div className="rounded-lg border border-neutral-200 p-3 text-xs leading-[18px]">
      <div className="flex items-center gap-2 font-bold">
        <span aria-hidden className={`size-2 rounded-full ${dot}`} />
        {title}
      </div>
      {detail && <div className="text-neutral-600">{detail}</div>}
    </div>
  );
}
