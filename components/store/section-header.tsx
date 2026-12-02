import Link from "next/link";
import { MdChevronRight } from "react-icons/md";
import { buttonVariants } from "@/components/ui/button";

type SectionHeaderProps = {
  title: string;
  href: string;
  linkLabel: string;
};

export function SectionHeader({ title, href, linkLabel }: SectionHeaderProps) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <Link
        href={href}
        className={buttonVariants({ variant: "link", className: "gap-1 px-0" })}
      >
        {linkLabel}
        <MdChevronRight className="size-[18px]" aria-hidden />
      </Link>
    </div>
  );
}