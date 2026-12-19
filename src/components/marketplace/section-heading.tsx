type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-black uppercase tracking-[0.22em] text-[#F15A24]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-[#202020] sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-7 text-[#777777]">{description}</p>
    </div>
  );
}
