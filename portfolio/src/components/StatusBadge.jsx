export default function StatusBadge() {
  return (
    <div className="fixed top-20 right-6 z-40 hidden md:block">
      <div className="flex items-center gap-2 bg-navy-light/80 backdrop-blur-sm border border-navy-lighter rounded-full px-3 py-1.5 hover:border-cyan/30 transition-colors">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
        </span>
        <span className="text-slate text-[10px] font-mono">
          Building data systems @ Nielsen
        </span>
      </div>
    </div>
  );
}
