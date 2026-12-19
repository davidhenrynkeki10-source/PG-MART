import { ShoppingCart } from "@/components/icons";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="PG MART home">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F15A24] text-white shadow-sm shadow-orange-200">
        <ShoppingCart className="h-5 w-5" strokeWidth={2.5} />
      </span>
      <span className="leading-none">
        <span className="block text-lg font-black tracking-tight text-[#202020]">PG MART</span>
        <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#777777]">
          Pearl Gardens
        </span>
      </span>
    </Link>
  );
}
