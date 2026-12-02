import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-canvas text-text-primary font-sans flex flex-col items-center justify-center px-4 py-10">
      <main className="w-full max-w-md flex flex-col items-center gap-section-gap">
        <Outlet />
      </main>
    </div>
  );
}