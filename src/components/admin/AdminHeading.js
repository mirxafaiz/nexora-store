// Title row at the top of each admin page, with an optional button on the right.
export default function AdminHeading({ title, text, action }) {
  return (
    <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-bold leading-tight md:text-[36px]">{title}</h1>
        {text && <p className="mt-2 text-ship-gray">{text}</p>}
      </div>
      {action}
    </header>
  );
}
