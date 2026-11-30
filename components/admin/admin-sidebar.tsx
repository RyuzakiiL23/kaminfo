"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MdDashboard,
  MdLaptopMac,
  MdCategory,
  MdAccountTree,
  MdBrandingWatermark,
  MdLocalOffer,
} from "react-icons/md";
import type { IconType } from "react-icons";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";

type NavItem = { label: string; href: string; Icon: IconType };

const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin", Icon: MdDashboard }],
  },
  {
    label: "Catalog",
    items: [
      { label: "Products", href: "/admin/products", Icon: MdLaptopMac },
      { label: "Categories", href: "/admin/categories", Icon: MdCategory },
      { label: "Subcategories", href: "/admin/subcategories", Icon: MdAccountTree },
      { label: "Brands", href: "/admin/brands", Icon: MdBrandingWatermark },
    ],
  },
  {
    label: "Marketing",
    items: [{ label: "Promotions", href: "/admin/promotions", Icon: MdLocalOffer }],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  // The dashboard only matches /admin exactly. Every other item also matches
  // its sub-pages, so /admin/products/new keeps "Products" highlighted.
  function isActive(href: string) {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b">
        <div className="relative h-12 w-full group-data-[collapsible=icon]:h-8">
          <Image
            src="/images/nbg-logo.png"
            alt="Logo"
            fill
            className="object-contain object-left"
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        {NAV_GROUPS.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map(({ label, href, Icon }) => {
                  const active = isActive(href);
                  return (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={label}
                        render={
                          <Link
                            href={href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setOpenMobile(false)}
                          />
                        }
                      >
                        <Icon aria-hidden />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t">
        <div className="flex items-center gap-3 overflow-hidden p-1">
          <Avatar className="size-8 shrink-0">
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-sm font-semibold">Admin name</p>
            <p className="truncate text-xs text-muted-foreground">admin@example.com</p>
          </div>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}