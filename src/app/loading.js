export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">

      {/* Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px]" />

      <div className="relative flex flex-col items-center">

        <div className="relative">
          <div className="w-40 h-40 rounded-full border border-cyan-500/20" />

          <div className="absolute inset-0 rounded-full border-t-4 border-cyan-400 animate-spin" />
        </div>

        <div className="absolute text-white text-4xl font-bold">
          TB
        </div>

        <div className="mt-10 text-center">
          <h2 className="text-white text-2xl font-semibold">
            Travelors BaBa
          </h2>

          <p className="text-gray-400 mt-2">
            Preparing your journey...
          </p>
        </div>

      </div>
    </div>
  );
}