export default function SignalTimer({
  timer = 30,
}) {
  const progress = (timer / 30) * 100;

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 text-center">

      <h3 className="text-slate-400 mb-4">
        Countdown
      </h3>

      <div className="relative w-40 h-40 mx-auto">

        <svg
          viewBox="0 0 120 120"
          className="w-full h-full -rotate-90"
        >
          <circle
            cx="60"
            cy="60"
            r="50"
            stroke="#1e293b"
            strokeWidth="10"
            fill="none"
          />

          <circle
            cx="60"
            cy="60"
            r="50"
            stroke="#22c55e"
            strokeWidth="10"
            fill="none"
            strokeDasharray="314"
            strokeDashoffset={
              314 - (314 * progress) / 100
            }
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold">

          {timer}

        </div>

      </div>

    </div>
  );
}