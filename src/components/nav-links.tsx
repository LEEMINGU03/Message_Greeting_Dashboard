"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/generate", label: "문안 생성" },
  { href: "/archive", label: "문안 아카이브" },
  { href: "/sources", label: "사이트 설정" },
];

export function NavLinks() {
  const pathname = usePathname();
  return links.map(({ href, label }) => {
    const active = pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        className={`rounded-lg px-3 py-2.5 text-sm ${active ? "bg-blue-50 font-medium text-blue-800" : "text-neutral-700 hover:bg-neutral-50"}`}
      >
        {label}
      </Link>
    );
  });
}
