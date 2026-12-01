import { MdStorefront, MdLogout } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { logout } from "@/actions/auth";

export function AdminTopbar() {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b bg-background px-4">
      <SidebarTrigger aria-label="Toggle sidebar" />
      <Separator orientation="vertical" className="h-5" />
      <span className="text-sm font-medium text-muted-foreground">Admin panel</span>

      <div className="ms-auto flex items-center gap-2">
        <Button variant="outline" size="sm">
          <MdStorefront className="size-4" aria-hidden />
          <span className="hidden sm:inline">View store</span>
        </Button>

        <form action={logout}>
          <Button type="submit" variant="outline" size="sm">
            <MdLogout className="size-4" aria-hidden />
            <span className="hidden sm:inline">Log out</span>
          </Button>
        </form>
      </div>
    </header>
  );
}