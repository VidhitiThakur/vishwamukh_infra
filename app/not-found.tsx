import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0B2C4D] px-6">

      <div className="text-center">

        <h1 className="text-8xl font-bold text-orange-500">
          404
        </h1>

        <h2 className="mt-6 text-4xl font-bold text-white">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-300 max-w-md mx-auto">
          Sorry, the page you are looking for doesn't exist or may have been moved.
        </p>

        <Link
          href="/"
          className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition"
        >
          Return to Home
        </Link>

      </div>

    </main>
  );
}