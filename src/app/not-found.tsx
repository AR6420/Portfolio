import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="missing wrap">
      <h1>This page didn’t converge.</h1>
      <p>The address may be old or mistyped. Everything lives on the home page.</p>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </main>
  );
}
