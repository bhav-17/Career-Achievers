
export default function PageIntro({
  tag,
  title,
  copy,
}: {
  tag: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="border-b border-slate-100 bg-white py-12 sm:py-14">
      <div className="container">
        <span className="eyebrow">{tag}</span>

        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-.045em] text-slate-900 sm:text-4xl">
          {title}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {copy}
        </p>

        <div className="mt-6 h-1 w-12 rounded-full bg-emerald-600" />
      </div>
    </section>
  );
}
