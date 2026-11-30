import Breadcrumbs from "./Breadcrumbs";

// Top of inner pages: breadcrumb, big title and a short line of text.
export default function PageHeader({ breadcrumbs, title, text }) {
  return (
    <header className="mb-8 md:mb-10">
      <Breadcrumbs items={breadcrumbs} />
      <h1 className="mt-4 text-[28px] font-bold leading-tight md:text-[40px]">{title}</h1>
      {text && <p className="mt-2 max-w-2xl text-ship-gray">{text}</p>}
    </header>
  );
}
