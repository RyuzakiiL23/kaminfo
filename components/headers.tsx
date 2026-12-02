"use client";

import { useEffect, useRef, useState } from "react";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { MdSearch, MdClose, MdStorefront } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CartTrigger } from "@/components/cart/cart-trigger";
import { useCart } from "@/components/store/cart-provider";

type HeaderProps = {
  categories: { id: number; name: string }[];
};

const SEARCH_PLACEHOLDER = "Rechercher un PC portable, RTX 4070, MacBook, SSD...";

export function Header({ categories }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { count } = useCart();

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3.5 lg:gap-6">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Home"
          className="relative block h-10 w-28 shrink-0 sm:h-14 sm:w-36"
        >
          <Image
            src="/images/nbg-logo.png"
            alt="Logo"
            fill
            priority
            sizes="144px"
            className="object-contain"
          />
        </Link>

        {/* Search bar: large screens */}
        <Form action="/catalog" className="relative hidden max-w-xl flex-1 lg:block">
          <Input
            type="search"
            name="q"
            placeholder={SEARCH_PLACEHOLDER}
            aria-label="Search"
            className="h-10 rounded-full pe-12 ps-4"
          />
          <Button
            type="submit"
            size="icon"
            aria-label="Search"
            className="absolute end-1 top-1 size-8 rounded-full"
          >
            <MdSearch className="size-[18px]" aria-hidden />
          </Button>
        </Form>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {/* Search icon: phones and small tablets */}
          <Button
            variant="ghost"
            size="icon"
            className="size-10 lg:hidden"
            aria-label={searchOpen ? "Close search" : "Open search"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            {searchOpen ? (
              <MdClose className="size-6" aria-hidden />
            ) : (
              <MdSearch className="size-6" aria-hidden />
            )}
          </Button>

          <CartTrigger count={count} onClick={() => setCartOpen(true)} />
        </div>
      </div>

      {/* Search row: phones and small tablets */}
      {searchOpen && (
        <div className="border-t lg:hidden">
          <Form
            action="/catalog"
            onSubmit={() => setSearchOpen(false)}
            className="mx-auto max-w-7xl px-4 py-3 sm:px-6"
          >
            <div className="relative">
              <MdSearch
                className="pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                ref={inputRef}
                type="search"
                name="q"
                placeholder={SEARCH_PLACEHOLDER}
                aria-label="Search"
                className="h-11 rounded-full ps-10"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                }}
              />
            </div>
          </Form>
        </div>
      )}

      {/* Primary navigation */}
      <nav aria-label="Primary" className="border-t">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
          <ul className="flex items-center gap-5 overflow-x-auto py-2.5 sm:gap-6">
            {categories.map((category) => (
              <li key={category.id} className="whitespace-nowrap text-sm font-medium">
                <Link
                  href={`/catalog?category=${category.id}`}
                  className="hover:text-primary"
                >
                  {category.name}
                </Link>
              </li>
            ))}
            <li className="whitespace-nowrap text-sm font-medium text-destructive">
              <Link href="/catalog?offers=1" className="hover:underline">
                Special Offers
              </Link>
            </li>
          </ul>
          <span className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground md:inline-flex">
            <MdStorefront className="size-4" aria-hidden />
            Showroom info placeholder
          </span>
        </div>
      </nav>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
}