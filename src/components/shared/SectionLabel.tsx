interface SectionLabelProps {
  text: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionLabel({ text, centered = false, light = false }: SectionLabelProps) {
  return (
    <span
      className={`
        inline-block text-xs font-body font-medium uppercase tracking-[2px] mb-4
        ${light ? 'text-gold' : 'text-gold'}
        ${centered ? 'text-center' : 'text-left'}
      `}
      style={!centered ? { borderLeft: '3px solid #c9a84c', paddingLeft: '12px' } : undefined}
    >
      {text}
    </span>
  );
}
