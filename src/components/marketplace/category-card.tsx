import type { ShopCategory } from "@/data/marketplace";

export function CategoryCard({ category }: { category: ShopCategory }) {
  const Icon = category.icon;

  return (
    <article className="group rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F15A24]/30 hover:shadow-xl hover:shadow-orange-100">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#F15A24] transition group-hover:bg-[#F15A24] group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-base font-black text-[#202020]">{category.name}</h3>
      <p className="mt-2 text-sm leading-6 text-[#777777]">{category.description}</p>
    </article>
  );
}
