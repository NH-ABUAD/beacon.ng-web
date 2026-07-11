import { useMatches } from "react-router-dom";

export default function DashboardHeader() {
  const matches = useMatches();
  const current = [...matches].reverse().find((m) => m.handle?.title);

  return (
    <header className="px-6 py-6 md:px-8 border-b border-slate-200 bg-white">
      <h1 className="text-xl font-bold text-slate-900">
        {current?.handle?.title ?? "Dashboard"}
      </h1>
      {current?.handle?.subtitle && (
        <p className="text-sm text-slate-500 mt-1">{current.handle.subtitle}</p>
      )}
    </header>
  );
}
