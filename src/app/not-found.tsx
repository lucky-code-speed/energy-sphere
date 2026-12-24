import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-sm font-semibold text-orange-600">404</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page or record you are looking for does not exist.</p>
      <Link href="/" className="mt-6 inline-block rounded-md bg-slate-900 px-5 py-3 font-medium text-white">
        Back to home
      </Link>
    </div>
  );
}
