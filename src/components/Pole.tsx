export default function Pole({ capSize = "h-5" }: { capSize?: string }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <div className={`chrome ${capSize} w-full shrink-0 rounded-t-[3px] shadow-[0_3px_8px_rgba(0,0,0,0.35)]`} />
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="pole-stripes absolute inset-0" aria-hidden />
        <div className="pole-glass absolute inset-0" aria-hidden />
        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/45 to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
      </div>
      <div className={`chrome ${capSize} w-full shrink-0 rounded-b-[3px] shadow-[0_3px_8px_rgba(0,0,0,0.35)]`} />
    </div>
  );
}
