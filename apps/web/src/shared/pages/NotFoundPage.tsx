import { Link } from "react-router-dom";
import { Button } from "@/shared/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-indigo-600">404</h1>
      <p className="mt-4 text-lg text-slate-600">Page not found</p>
      <Link to="/" className="mt-8">
        <Button>Go home</Button>
      </Link>
    </div>
  );
}
