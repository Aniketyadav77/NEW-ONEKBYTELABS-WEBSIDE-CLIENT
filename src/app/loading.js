export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FAF9F6]/60 backdrop-blur-md">
      <div className="flex flex-col items-center gap-5 glass-card p-8 rounded-3xl">
        <div className="relative flex items-center justify-center">
          {/* Outer rotating ring */}
          <div className="absolute w-16 h-16 border-4 border-[#FF6B00]/10 border-t-[#FF6B00] rounded-full animate-spin shadow-[0_0_15px_rgba(255,107,0,0.3)]"></div>
          {/* Inner pulsing dot */}
          <div className="w-3 h-3 bg-[#FF6B00] rounded-full animate-ping"></div>
        </div>
        <p className="text-[#FF6B00] font-bold tracking-widest text-xs uppercase" style={{ letterSpacing: "0.2em" }}>
          Loading
        </p>
      </div>
    </div>
  );
}
