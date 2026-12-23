import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 left-5 sm:left-auto z-50 max-w-sm bg-[#321D2B] text-[#F7F0E8] border border-[#B58A72]/50 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-[13px] shadow-lg animate-ramis-fade"
    >
      <Check className="w-4 h-4 text-[#B58A72] shrink-0" strokeWidth={2} />
      <span>{message}</span>
    </div>
  );
}
