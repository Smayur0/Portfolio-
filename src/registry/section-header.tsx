type SectionHeaderProps = {
  /** Small uppercase eyebrow, e.g. "Experience" */
  label: string;
  /** Optional larger heading under the eyebrow */
  title?: string;
};

const SectionHeader = ({ label, title }: SectionHeaderProps) => {
  return (
    <div className="mb-8 md:mb-10">
      <h2 className="font-display text-muted-foreground text-sm font-semibold tracking-[0.12em] uppercase">
        {label}
      </h2>
      {title && (
        <p className="font-display text-foreground mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          {title}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
