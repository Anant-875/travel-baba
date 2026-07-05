import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-110 w-220 rounded-3xl mx-70 my-40 bg-gray-950 flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-8xl font-bold text-blue-500">
        404
      </h1>

      <h2 className="mt-4 text-4xl font-bold text-white">
        Page Not Found
      </h2>

      <p className="mt-4 text-gray-400 max-w-md">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
      >
        Go Home
      </Link>
    </div>
  );
}