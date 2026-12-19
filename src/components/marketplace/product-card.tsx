import { Plus } from "@/components/icons";
import type { DemoProduct } from "@/data/marketplace";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: DemoProduct }) {
  const Icon = product.icon;

  return (
    <article className="rounded-[1.75rem] border border-neutral-200 bg-white p-4 shadow-sm">
      <div className={cn("flex h-40 items-center justify-center rounded-[1.35rem]", product.accent)}>
        <Icon className="h-16 w-16" strokeWidth={1.6} />
      </div>
      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-black text-[#202020]">{product.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#777777]">{product.shop}</p>
          </div>
          <span className="shrink-0 font-black text-[#F15A24]">{product.price}</span>
        </div>
        <p className="mt-2 text-sm leading-6 text-[#777777]">{product.description}</p>
        <button
          className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F15A24] text-sm font-black text-white transition enabled:hover:bg-[#d94f20] disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-[#777777]"
          disabled={!product.available}
        >
          <Plus className="h-4 w-4" />
          {product.available ? "Add to cart" : "Unavailable"}
        </button>
      </div>
    </article>
  );
}
