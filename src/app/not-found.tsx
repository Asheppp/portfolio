import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[760px] flex-col items-center justify-center px-5 pt-32 text-center">
      <p className="section-label">(404) Not found</p>
      <h1 className="mt-4 font-serif text-[40px] font-semibold md:text-[56px]">This page doesn&apos;t exist.</h1>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-ink px-6 text-sm font-medium text-white hover:bg-black/80"
      >
        Back home
      </Link>
    </section>
  );
}
