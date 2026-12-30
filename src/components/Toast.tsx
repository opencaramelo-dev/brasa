import React from 'react';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      <Check size={15} />
      <span>{message}</span>
    </div>
  );
};
