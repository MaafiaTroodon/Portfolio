import Link from "next/link";

export default function NotFound() {
  return (
    <section data-tone="ink" className="flex min-h-[100svh] flex-col justify-end bg-ink pb-16 pt-32 text-chalk">
      <div className="wrap">
        <h1 className="display d-xl">
          Out<span className="text-optic">.</span>
        </h1>
        <p className="lead mt-6 max-w-[30rem]">That page landed wide of the line. The rest of the site is still in play.</p>
        <Link href="/" className="btn-optic mt-8">
          Back to the start
        </Link>
      </div>
    </section>
  );
}
