"use client";

import { AdminNavLinks } from "@/components/admin/admin-nav-links";

export function AdminSidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-border bg-card md:block">
      <div className="flex h-full flex-col gap-1 p-3">
        <AdminNavLinks />
      </div>
    </aside>
  );
}
