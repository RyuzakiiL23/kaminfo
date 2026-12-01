import { PageHeader } from "@/components/admin/page-header";
import { StatCards } from "@/components/admin/overview/stat-cards";
import { RecentProducts } from "@/components/admin/overview/recent-products";
import { LowStock } from "@/components/admin/overview/low-stock";
import { ProductsByCategory } from "@/components/admin/overview/products-by-category";
import { ActivePromotions } from "@/components/admin/overview/active-promotions";
import { Button } from "@/components/ui/button";
import { MdAdd } from "react-icons/md";

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Overview of your store.">
        <Button>
          <MdAdd className="size-5" aria-hidden />
          Add product
        </Button>
      </PageHeader>

      <StatCards />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentProducts />
        </div>
        <LowStock />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <ProductsByCategory />
        <ActivePromotions />
      </div>
    </>
  );
}