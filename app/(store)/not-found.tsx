import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function StoreNotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-6 py-24 text-center">
      <p className="text-sm font-semibold text-primary">404</p>
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">
        This product or page doesn&apos;t exist, or it was removed.
      </p>
      <Link href="/catalog" className={buttonVariants()}>
        Browse the catalog
      </Link>
    </div>
  );
}