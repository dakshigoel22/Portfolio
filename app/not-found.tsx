import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1>That page isn’t here.</h1>
      <p><Link href="/work">See the work</Link> or <Link href="/">go home</Link>.</p>
    </main>
  );
}
