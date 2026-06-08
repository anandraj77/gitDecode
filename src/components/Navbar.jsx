
export default function Navbar({ onReset }) {
  return (
    <nav className="border-b border-zinc-800 bg-zinc-900/20 backdrop-blur sticky top-0 z-50 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={onReset}>
          <span className="font-medium text-sm text-zinc-100 tracking-tight">GitDecode</span>
        </div>
        <div className="text-xs text-zinc-500 font-mono">
          System Node Active
        </div>
      </div>
    </nav>
  );
}