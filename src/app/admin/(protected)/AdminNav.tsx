"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Dashboard", match: (p: string) => p === "/admin" || p.startsWith("/admin/events") },
  { href: "/admin/expenses", label: "Expense log", match: (p: string) => p.startsWith("/admin/expenses") },
  { href: "/admin/buyers", label: "Buyers", match: (p: string) => p.startsWith("/admin/buyers") || p.startsWith("/admin/orders") },
  { href: "/admin/gift-tickets", label: "Gift tickets", match: (p: string) => p.startsWith("/admin/gift-tickets") },
  { href: "/admin/donations", label: "Donations", match: (p: string) => p.startsWith("/admin/donations") },
  { href: "/admin/settings", label: "Settings", match: (p: string) => p.startsWith("/admin/settings") },
  { href: "/admin/help", label: "Help", match: (p: string) => p.startsWith("/admin/help") },
];

/**
 * The admin menu, shop-style (user, 2026-12-07): plain text spread evenly
 * across the bar, burgundy on hover, the current page burgundy with a bar
 * under it. No button boxes here (the rest of admin keeps its buttons).
 */
export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin" className="overflow-x-auto">
      <ul className="flex min-w-max justify-between gap-6 sm:min-w-0">
        {ITEMS.map((it) => {
          const on = it.match(path);
          return (
            <li key={it.href} className="flex-1 text-center">
              <Link
                href={it.href}
                aria-current={on ? "page" : undefined}
                className={`inline-block border-b-2 px-1 py-3 text-[15px] font-semibold whitespace-nowrap no-underline transition-colors ${
                  on ? "border-burgundy text-burgundy" : "border-transparent text-ink hover:border-burgundy/40 hover:text-burgundy"
                }`}
              >
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
