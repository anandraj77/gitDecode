
import { AlertCircle } from 'lucide-react';

export default function EmptyState({ message, onRetry }) {
  return (
    <div className="max-w-md mx-auto my-12 p-6 bg-zinc-900/50 border border-red-900/30 rounded-lg text-center">
      <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-3" />
      <h3 className="text-sm font-medium text-zinc-200 mb-1">Execution Interrupted</h3>
      <p className="text-xs text-zinc-400 mb-4">{message}</p>
      <button 
        onClick={onRetry}
        className="text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-4 py-2 rounded border border-zinc-700 transition"
      >
        Return to Parameters Setup
      </button>
    </div>
  );
}