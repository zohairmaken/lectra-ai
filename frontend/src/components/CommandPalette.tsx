import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, LayoutDashboard, Library, LineChart, MessageSquare, UploadCloud, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Command {
  id: string;
  label: string;
  icon: React.ReactNode;
  action: () => void;
  group: string;
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const baseCommands: Command[] = [
    { id: 'dashboard', label: 'Go to Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, action: () => navigate('/app/dashboard'), group: 'Navigate' },
    { id: 'library', label: 'Open Library', icon: <Library className="w-4 h-4" />, action: () => navigate('/app/library'), group: 'Navigate' },
    { id: 'upload', label: 'Upload a Lecture', icon: <UploadCloud className="w-4 h-4" />, action: () => navigate('/app/upload'), group: 'Navigate' },
    { id: 'analytics', label: 'View Analytics', icon: <LineChart className="w-4 h-4" />, action: () => navigate('/app/analytics'), group: 'Navigate' },
    { id: 'chat', label: 'AI Chat', icon: <MessageSquare className="w-4 h-4" />, action: () => navigate('/app/chat'), group: 'Navigate' },
  ];

  const filtered = query.trim()
    ? baseCommands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))
    : baseCommands;

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => { setSelected(0); }, [query]);

  const run = (cmd: Command) => {
    cmd.action();
    onClose();
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
    if (e.key === 'Enter') { e.preventDefault(); if (filtered[selected]) run(filtered[selected]); }
    if (e.key === 'Escape') onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: -8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: -8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="w-full max-w-lg bg-surface/95 backdrop-blur-xl border border-border rounded-xl shadow-soft-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKey}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border">
              <Search className="w-4 h-4 text-muted shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands…"
                className="flex-1 bg-transparent text-sm text-text outline-none placeholder:text-muted"
              />
              <button onClick={onClose} className="text-muted hover:text-text transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 && (
                <p className="text-sm text-muted text-center py-8">No commands match "{query}"</p>
              )}
              {filtered.map((cmd, i) => (
                <button
                  key={cmd.id}
                  onClick={() => run(cmd)}
                  onMouseEnter={() => setSelected(i)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                    i === selected ? 'bg-primary-light text-primary-dark' : 'text-text hover:bg-surface2'
                  }`}
                >
                  <span className={i === selected ? 'text-primary-dark' : 'text-muted'}>{cmd.icon}</span>
                  <span className="text-sm font-medium">{cmd.label}</span>
                  <span className={`ml-auto text-[10px] ${i === selected ? 'text-primary-dark/60' : 'text-muted'}`}>{cmd.group}</span>
                </button>
              ))}
            </div>

            {/* Footer hint */}
            <div className="border-t border-border px-4 py-2 flex items-center gap-4 text-[10px] text-muted">
              <span><kbd className="font-mono bg-surface2 px-1.5 py-0.5 rounded">↑↓</kbd> Navigate</span>
              <span><kbd className="font-mono bg-surface2 px-1.5 py-0.5 rounded">↵</kbd> Select</span>
              <span><kbd className="font-mono bg-surface2 px-1.5 py-0.5 rounded">Esc</kbd> Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

