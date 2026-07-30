import { RiCpuLine, RiNotification3Line, RiUser3Line } from "react-icons/ri";

export default function Navbar() {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md flex items-center justify-between px-8">

      <div>
        <h1 className="text-2xl font-bold text-white">
          Smart City Command Center
        </h1>

        <p className="text-slate-400 text-sm">
          AI Powered Traffic Monitoring System
        </p>
      </div>

      <div className="flex items-center gap-6">

        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30">

          <RiCpuLine className="text-emerald-400 text-xl" />

          <span className="text-emerald-400 font-semibold">
            AI Online
          </span>

        </div>

        <button className="text-slate-300 hover:text-white">
          <RiNotification3Line size={22} />
        </button>

        <button className="text-slate-300 hover:text-white">
          <RiUser3Line size={22} />
        </button>

      </div>

    </header>
  );
}