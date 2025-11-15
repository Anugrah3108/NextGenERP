import { TriangleAlert } from "lucide-react";
export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex items-center space-x-2">
        <TriangleAlert className="w-8 h-8" />
        <h1 className="font-semibold text-2xl">Let's create ERP.</h1>
      </div>
    </div>
  );
}
