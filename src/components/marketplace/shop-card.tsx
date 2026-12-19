import { Clock, Star } from "@/components/icons";
import type { DemoShop } from "@/data/marketplace";
import { cn } from "@/lib/utils";

export function ShopCard({ shop }: { shop: DemoShop }) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-100">
      <div className={cn("relative h-36 p-5", shop.accent)}>
        <div className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-black text-[#15803d] shadow-sm">
          {shop.status}
        </div>
        <div className="flex h-full items-end">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-3xl font-black text-[#F15A24] shadow-sm">
            {shop.name.slice(0, 2).toUpperCase()}
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-[#202020]">{shop.name}</h3>
            <p className="mt-1 text-sm font-semibold text-[#F15A24]">{shop.category}</p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-sm font-black text-[#202020]">
            <Star className="h-3.5 w-3.5 fill-[#F15A24] text-[#F15A24]" />
            {shop.rating}
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-[#777777]">{shop.description}</p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-[#202020]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F7F5] px-3 py-1.5">
            <Clock className="h-3.5 w-3.5 text-[#F15A24]" />
            {shop.estimatedDelivery}
          </span>
          <span className="rounded-full bg-[#F7F7F5] px-3 py-1.5">Min. {shop.minimumOrder}</span>
        </div>
      </div>
    </article>
  );
}
