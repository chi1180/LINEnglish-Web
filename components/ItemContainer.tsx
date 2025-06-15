import type { ItemContainerProps } from "./props";

export default function ItemContainer({
  title,
  className,
  children,
}: ItemContainerProps) {
  return (
    <fieldset
      className={`border border-primary rounded-lg bg-card p-6 ${className}`}
    >
      <legend className="px-2 text-2xl font-bold text-foreground">
        {title}
      </legend>
      {children}
    </fieldset>
  );
}
