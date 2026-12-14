import Link from "next/link";
export default function NotFound() {
  return (
    <div className="page empty">
      <h1>No one here</h1>
      <p>This page doesn’t exist anymore.</p>
      <Link className="btn primary" href="/">
        Start swiping
      </Link>
    </div>
  );
}
