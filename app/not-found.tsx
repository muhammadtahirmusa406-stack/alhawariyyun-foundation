import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="font-semibold text-foundation-primary">404</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for may have moved or is unavailable.</p>
      <Link className="mt-6 rounded-full bg-foundation-primary px-5 py-3 font-semibold text-white" href="/">
        Return home
      </Link>
    </main>
  );
}
