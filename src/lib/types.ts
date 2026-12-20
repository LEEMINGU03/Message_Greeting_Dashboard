// supabase/migrations/0001_init.sql 과 맞춘 타입

export type SlotTag = "단독" | "신규 입점" | "공구클럽" | "시즌" | "컬렉션";

// campaigns.analysis
export type CampaignAnalysis = {
  brand: string;
  type: SlotTag;
  season: string | null;
  discount_max: string | null; // "37%"
  coupon: string | null; // "17%"
  hero_items: string[];
  condition: string | null; // "펀딩 달성 시"
  period: { start: string | null; end: string | null };
};

export type SourceStatus = "needs_api" | "active" | "blocked" | "disabled";

export type Source = {
  id: string;
  name: string;
  domain: string;
  url_pattern: string;
  status: SourceStatus;
  daily_limit: number;
  last_tested_at: string | null;
};

// copy_archive 뷰
export type ArchiveRow = {
  id: string;
  send_date: string | null;
  position: number;
  tag: string | null;
  brand: string | null;
  l1: string | null;
  l2: string | null;
  l3: string | null;
  origin: "history" | "ai" | "ai_edited";
  approved_at: string | null;
};
