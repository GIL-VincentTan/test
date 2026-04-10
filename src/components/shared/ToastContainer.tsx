import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useToast, ToastType } from './ToastContext';

const iconMap: Record<ToastType, React.FC<{ className?: string }>> = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

const styleMap: Record<ToastType, { bg: string; border: string; icon: string; progress: string }> = {
  success: {
    bg: 'bg-white',
    border: 'border-l-4 border-l-emerald-500',
    icon: 'text-emerald-500',
    progress: 'bg-emerald-500',
  },
  error: {
    bg: 'bg-white',
    border: 'border-l-4 border-l-red-500',
    icon: 'text-red-500',
    progress: 'bg-red-500',
  },
  warning: {
    bg: 'bg-white',
    border: 'border-l-4 border-l-amber-500',
    icon: 'text-amber-500',
    progress: 'bg-amber-500',
  },
  info: {
    bg: 'bg-white',
    border: 'border-l-4 border-l-blue-500',
    icon: 'text-blue-500',
    progress: 'bg-blue-500',
  },
};

interface ToastItemProps {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration: number;
  onRemove: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ id, type, title, message, duration, onRemove }) => {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const Icon = iconMap[type];
  const styles = styleMap[type];

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const exitTimer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(id), 300);
    }, duration - 300);
    return () => clearTimeout(exitTimer);
  }, [id, duration, onRemove]);

  const handleClose = () => {
    setExiting(true);
    setTimeout(() => onRemove(id), 300);
  };

  return (
    <div
      className={`
        ${styles.bg} ${styles.border} rounded-lg shadow-lg overflow-hidden
        transform transition-all duration-300 ease-out w-96 pointer-events-auto
        ${visible && !exiting ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      <div className="flex items-start gap-3 p-4">
        <Icon className={`w-5 h-5 ${styles.icon} flex-shrink-0 mt-0.5`} />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900">{title}</p>
          {message && <p className="text-sm text-gray-600 mt-0.5">{message}</p>}
        </div>
        <button
          onClick={handleClose}
          className="flex-shrink-0 p-0.5 text-gray-400 hover:text-gray-600 transition-colors rounded"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="h-0.5 bg-gray-100">
        <div
          className={`h-full ${styles.progress} transition-all ease-linear`}
          style={{
            width: visible && !exiting ? '0%' : '100%',
            transitionDuration: visible && !exiting ? `${duration - 300}ms` : '0ms',
          }}
        />
      </div>
    </div>
  );
};

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map(toast => (
        <ToastItem
          key={toast.id}
          id={toast.id}
          type={toast.type}
          title={toast.title}
          message={toast.message}
          duration={toast.duration ?? 4000}
          onRemove={removeToast}
        />
      ))}
    </div>
  );
};

export default ToastContainer;
