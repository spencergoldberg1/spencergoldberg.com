import Link from "next/link";
import { Masthead } from "@/components/chrome";

export default function NotFound() {
  return (
    <Masthead active="home">
      <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-semibold tracking-[-0.035em]">This page does not exist.</h1>
      <p className="mt-5 text-lg text-muted">
        The link may be old.{" "}
        <Link href="/" className="font-medium text-ink underline underline-offset-4">
          Go to the home page
        </Link>
        .
      </p>
    </Masthead>
  );
}
