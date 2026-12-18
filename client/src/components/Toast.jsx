import { CheckCircle, CircleAlert } from 'lucide-react';

export default function Toast({ toasts, onRemove }) {
  return (
    <div className="toast-wrap">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast flex items-center gap-gutter-sm"
          onAnimationEnd={(e) => {
            if (e.animationName === 'jsdToastOut') onRemove(toast.id);
          }}
        >
          {toast.type === 'error' ? <CircleAlert className="w-5 h-5 text-red-400" /> : <CheckCircle className="w-5 h-5 text-green-400" />}
          <span className="text-sm">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}