// A labelled text input with an error message underneath (docs/DESIGN_SYSTEM.md, section 6.9).
export default function FormField({ label, name, error, hint, as = "input", className = "", ...props }) {
  const id = `field-${name}`;
  const Tag = as;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
      </label>
      <Tag
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`w-full rounded-xl border bg-white px-4 text-base outline-none transition-colors placeholder:text-ship-gray/60 focus:border-ink focus-visible:ring-2 focus-visible:ring-brand/40 ${
          as === "textarea" ? "min-h-24 py-3" : "h-12"
        } ${error ? "border-brand" : "border-ink/15"}`}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-brand">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ship-gray">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
