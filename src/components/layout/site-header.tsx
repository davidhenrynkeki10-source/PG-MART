import { MapPin, Search, ShoppingBag } from "@/components/icons";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";

const navigation = [
  { label: "Categories", href: "#categories" },
  { label: "Shops", href: "#shops" },
  { label: "Popular", href: "#popular" },
  { label: "How it works", href: "#how-it-works" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-[#777777] transition hover:bg-orange-50 hover:text-[#F15A24]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto hidden min-w-0 flex-1 max-w-md items-center rounded-full border border-neutral-200 bg-[#F7F7F5] px-4 py-2.5 md:flex">
          <Search className="mr-2 h-4 w-4 shrink-0 text-[#777777]" />
          <span className="truncate text-sm text-[#777777]">Search shops, groceries, meals, medicine...</span>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-orange-50 px-3 py-2 text-sm font-semibold text-[#F15A24] xl:flex">
          <MapPin className="h-4 w-4" />
          Pearl Gardens Estate
        </div>

        <ButtonLink href="#popular" variant="secondary" className="hidden gap-2 sm:inline-flex">
          <ShoppingBag className="h-4 w-4" />
          Cart
        </ButtonLink>
        <ButtonLink href="#shops" className="hidden sm:inline-flex">Start shopping</ButtonLink>
      </div>
    </header>
  );
}
