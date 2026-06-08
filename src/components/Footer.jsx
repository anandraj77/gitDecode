

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-zinc-950 px-6 py-8 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 space-y-4 md:space-y-0">
        <div>
          <span>&copy; {new Date().getFullYear()} GitDecode. Structural code evaluation standard.</span>
        </div>
        <div className="flex space-x-6">
          <span className="hover:text-zinc-300 cursor-pointer">Security Protocol</span>
          <span className="hover:text-zinc-300 cursor-pointer">Data Extraction Engine Documentation</span>
          <span className="hover:text-zinc-300 cursor-pointer">Telemetry Logs</span>
        </div>
      </div>
    </footer>
  );
}