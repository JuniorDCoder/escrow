import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { logoutAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { AdminMobileNav } from "@/components/admin/admin-mobile-nav";

export function AdminTopbar({ email }: { email: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card">
      <div className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-1">
          <AdminMobileNav />
          <Link href="/admin" className="flex min-w-0 items-center gap-2 font-semibold">
            <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
            <span className="truncate">{APP_NAME}</span>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              Admin
            </Badge>
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
          <span className="hidden md:inline">{email}</span>
          <form action={logoutAction}>
            <Button type="submit" variant="ghost" size="sm">
              Log out
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
