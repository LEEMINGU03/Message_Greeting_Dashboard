import { Suspense } from "react";
import { NavLinks } from "./nav-links";
import { CollectorStatus, StatusBox } from "./collector-status";

export function Sidebar() {
  return (
    <nav className="flex max-w-60 flex-[1_1_200px] flex-col gap-1 border-r border-neutral-200 bg-white px-4 py-6">
      <div className="px-3 pb-5 text-base font-bold">카톡 문안 스튜디오</div>
      <NavLinks />
      <div className="mt-auto pt-6">
        <Suspense fallback={<StatusBox dot="bg-neutral-300" title="수집기 확인 중" />}>
          <CollectorStatus />
        </Suspense>
      </div>
    </nav>
  );
}
