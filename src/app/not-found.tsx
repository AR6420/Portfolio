import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="missing">
      <h1>This page didn’t converge.</h1>
      <p>The address may be old or mistyped. Everything lives on the home page.</p>
      <Link className="button main" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
