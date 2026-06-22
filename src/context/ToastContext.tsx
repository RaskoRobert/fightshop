import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '../lib/utils';

type ToastType = 'success' | 'error' | 'info';
interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastCtx {
  push: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastCtx | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((arr) => [...arr, { id, type, message }]);
    setTimeout(() => setToasts((arr) => arr.filter((t) => t.id !== id)), 3200);
  }, []);

  const remove = (id: string) => setToasts((arr) => arr.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-2 max-w-sm w-full">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              'flex items-start gap-3 p-3 pr-2 rounded-fs shadow-fs-lg border animate-slide-in',
              'bg-white dark:bg-ink-900 border-ink-200 dark:border-ink-700',
            )}
          >
            <div className="mt-0.5">
              {t.type === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
              {t.type === 'error' && <AlertCircle className="h-5 w-5 text-red-500" />}
              {t.type === 'info' && <Info className="h-5 w-5 text-navy-600" />}
            </div>
            <p className="text-sm text-ink-800 dark:text-ink-100 flex-1">{t.message}</p>
            <button onClick={() => remove(t.id)} className="text-ink-400 hover:text-ink-700 dark:hover:text-ink-100">
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
