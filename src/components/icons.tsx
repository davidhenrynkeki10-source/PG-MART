import type { ReactElement, SVGProps } from "react";

export type IconComponent = (props: SVGProps<SVGSVGElement> & { strokeWidth?: number }) => ReactElement;

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Apple(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M12 6c-5 0-7 4-6 8 1 4 4 7 6 7s5-3 6-7c1-4-1-8-6-8Z" /><path d="M12 6c1-3 3-4 6-4-1 3-3 5-6 4Z" /><path d="M12 6c-1-2-2-3-4-4" /></Icon>;
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></Icon>;
}

export function Beef(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M18 7c3 3 2 8-1 11-4 4-10 4-12 1s0-8 4-12c3-3 7-4 9 0Z" /><path d="M9 12c1-2 4-3 6-1" /></Icon>;
}

export function Bike(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><circle cx="6" cy="17" r="3" /><circle cx="18" cy="17" r="3" /><path d="M6 17l4-8h4l4 8" /><path d="M10 9h-2" /><path d="M14 9l2-3h3" /></Icon>;
}

export function CakeSlice(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M4 11 20 6v13H4V11Z" /><path d="M4 11c5 3 11 3 16 0" /><path d="M8 5v3" /><path d="M14 3v3" /></Icon>;
}

export function Clock(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>;
}

export function Coffee(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M5 8h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z" /><path d="M16 9h2a3 3 0 0 1 0 6h-2" /><path d="M8 3v2" /><path d="M12 3v2" /></Icon>;
}

export function Croissant(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M4 13c2-5 6-8 12-8 3 0 5 2 5 4 0 4-5 8-11 8-3 0-5-1-6-4Z" /><path d="M8 13c2 2 6 3 10 1" /><path d="M6 17c2 3 5 4 8 3" /></Icon>;
}

export function Drumstick(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M15 5c3 2 4 6 2 9s-6 4-9 2l-4 4-2-2 4-4c-2-3-1-7 2-9s5-2 7 0Z" /><path d="M16 6 8 14" /></Icon>;
}

export function MapPin(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M12 21s7-5 7-11a7 7 0 0 0-14 0c0 6 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></Icon>;
}

export function Milk(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M8 2h8l-1 5 3 4v10H6V11l3-4-1-5Z" /><path d="M8 11h8" /><path d="M9 2h6" /></Icon>;
}

export function Pill(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M10 21a6 6 0 0 1-4-10l5-5a6 6 0 0 1 8 8l-5 5a6 6 0 0 1-4 2Z" /><path d="m9 15 6-6" /></Icon>;
}

export function Plus(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M12 5v14" /><path d="M5 12h14" /></Icon>;
}

export function Search(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></Icon>;
}

export function ShieldCheck(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></Icon>;
}

export function ShoppingBag(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M6 8h12l-1 13H7L6 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></Icon>;
}

export function ShoppingBasket(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M4 10h16l-2 10H6L4 10Z" /><path d="m8 10 4-6 4 6" /><path d="M9 14v3" /><path d="M15 14v3" /></Icon>;
}

export function ShoppingCart(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M4 5h2l2 11h9l3-8H8" /><circle cx="10" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" /></Icon>;
}

export function Soup(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M4 11h16v2a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-2Z" /><path d="M7 7c0-2 2-2 2-4" /><path d="M12 7c0-2 2-2 2-4" /><path d="M17 7c0-2 2-2 2-4" /></Icon>;
}

export function Star(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2l-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" /></Icon>;
}

export function Store(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M4 10h16l-1-5H5l-1 5Z" /><path d="M6 10v10h12V10" /><path d="M9 20v-6h6v6" /><path d="M4 10c0 2 3 2 4 0 1 2 5 2 6 0 1 2 4 2 6 0" /></Icon>;
}

export function Utensils(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><path d="M7 2v9" /><path d="M4 2v4a3 3 0 0 0 6 0V2" /><path d="M7 11v11" /><path d="M17 2v20" /><path d="M14 2h3a4 4 0 0 1 0 8h-3" /></Icon>;
}

export function WalletCards(props: SVGProps<SVGSVGElement>) {
  return <Icon {...props}><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18" /><path d="M7 15h4" /></Icon>;
}
