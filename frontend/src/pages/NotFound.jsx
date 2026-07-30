import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">

      <div className="text-center">

        <h1 className="text-8xl font-black text-blue-500">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-6">
          Page Not Found
        </h2>

        <p className="text-slate-400 mt-4">
          The page you are looking for doesn't exist.
        </p>

        <Link
          to="/dashboard"
          className="btn-primary mt-8 inline-flex"
        >
          Back to Dashboard
        </Link>

      </div>

    </div>
  );
}