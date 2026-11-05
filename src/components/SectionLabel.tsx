type SectionLabelProps = {
  children: string;
};

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <h2 className="relative inline-block text-xl font-bold uppercase tracking-wide text-neutral-800">
      {children}
      <span className="absolute inset-x-0 -bottom-1 border-b-2 border-orange-400" />
    </h2>
  );
}
