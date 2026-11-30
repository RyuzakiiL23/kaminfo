import Link from "next/link";
import { MdAdd } from "react-icons/md";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/admin/page-header";
import { ListPagination } from "@/components/admin/list/list-pagination";
import { ProductsToolbar } from "@/components/admin/products/products-toolbar";
import { ProductsTable } from "@/components/admin/products/products-table";

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        description="Manage your catalog, prices and stock."
      >
        <Link href="/admin/products/new" className={buttonVariants()}>
          <MdAdd className="size-5" aria-hidden />
          Add product
        </Link>
      </PageHeader>

      <Card className="gap-0 p-0">
        <ProductsToolbar />
        <ProductsTable />
        <ListPagination />
      </Card>
    </>
  );
}