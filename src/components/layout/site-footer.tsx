import { Logo } from "@/components/brand/logo";

const links = ["Customer support", "Vendor onboarding", "Driver operations", "Privacy", "Terms"];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-6 text-[#777777]">
            PG MART connects Pearl Gardens Estate customers with trusted local shops, online payments,
            and doorstep delivery operations.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {links.map((link) => (
            <span key={link} className="text-sm font-semibold text-[#202020]">
              {link}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
