type Props = {
  index: string;
  label: string;
  title?: string;
  id?: string;
  className?: string;
};

export function SectionHeading({ index, label, title, id, className = "" }: Props) {
  return (
    <div className={className}>
      <p className="section-label">
        ({index}) {label}
      </p>
      {title && (
        <h2
          id={id}
          className="mt-4 font-serif text-[32px] font-semibold leading-[1.15] tracking-tight md:text-[44px]"
        >
          {title}
        </h2>
      )}
    </div>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>;
}
