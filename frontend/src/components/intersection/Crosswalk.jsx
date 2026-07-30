function Crosswalk({ className, vertical = false }) {
  return (
    <div className={`absolute ${className}`}>
      <div
        className={`flex ${
          vertical ? "flex-col" : "flex-row"
        } gap-1`}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`bg-white opacity-90 rounded-sm ${
              vertical ? "w-8 h-4" : "w-4 h-8"
            }`}
          />
        ))}
      </div>
    </div>
  );
}