import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Header } from "@/components/headers";
import { Footer } from "@/components/footer";
import { CartProvider } from "@/components/store/cart-provider";
import { getNavCategories } from "@/lib/queries/store";

export const instant = false;

export default async function StoreLayout({ children }: { children: ReactNode }) {
  const categories = await getNavCategories();

  return (
    <CartProvider>
      <AnnouncementBar />
      <Header categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer />
    </CartProvider>
  );
}