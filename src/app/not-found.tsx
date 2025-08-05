import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-5xl font-bold mb-4">404</h1>
      <p className="mb-4 text-muted-foreground">Page not found</p>
      <Link href="/" className="text-primary underline">
        Go back home
      </Link>
    </div>
  );
}
