
"use client";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-white
      flex flex-col items-center justify-center">

      {/* Spinner */}
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full
          border-[3px] border-[#E8EEF8]" />

        <div className="absolute inset-0 rounded-full
          border-[3px] border-transparent
          border-t-[#1B5DD5] border-r-[#1B5DD5]
          animate-spin" />
      </div>

      {/* Loading Text */}
      <p className="mt-6 text-xs font-medium
        tracking-[0.2em] text-[#002F67]">
        LOADING
      </p>

      {/* Dots */}
      <div className="flex items-center gap-1.5 mt-3">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="w-1.5 h-1.5 rounded-full
              bg-[#1B5DD5] animate-bounce"
            style={{
              animationDelay: `${dot * 150}ms`,
            }}
          />
        ))}
      </div>

    </div>
  );
};

export default Loading;
