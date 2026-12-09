import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24 md:px-10">
      <h1 className="text-5xl font-extrabold tracking-tight">This page does not exist.</h1>
      <p className="mt-6 text-lg text-muted">
        The link may be old.{" "}
        <Link href="/" className="font-semibold text-ink underline underline-offset-4">
          Go to the home page
        </Link>
        .
      </p>
    </div>
  );
}
