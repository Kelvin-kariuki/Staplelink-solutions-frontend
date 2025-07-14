import React, { useState, useEffect } from "react";
import { CheckCircle, XCircle, Info, AlertCircle } from "lucide-react";

interface Toast {
  id: string;
  type: "success" | "error" | "info" | "warning";
  message: string;
}

const icons = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
  warning: AlertCircle,
};

const colors = {
  success: "bg-green-500",
  error: "bg-red-500",
  info: "bg-blue-500",
  warning: "bg-yellow-500",
};

export const Toaster: React.FC = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    const handleToast = (event: CustomEvent<Toast>) => {
      const toast = event.detail;
      setToasts((prev) => [...prev, toast]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 3000);
    };

    window.addEventListener("show-toast", handleToast as EventListener);
    return () =>
      window.removeEventListener("show-toast", handleToast as EventListener);
  }, []);

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2">
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        return (
          <div
            key={toast.id}
            className={`${
              colors[toast.type]
            } text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 animate-in slide-in-from-right duration-300`}
          >
            <Icon className="h-5 w-5" />
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
};

export const showToast = (type: Toast["type"], message: string) => {
  const toast: Toast = {
    id: Date.now().toString(),
    type,
    message,
  };

  window.dispatchEvent(new CustomEvent("show-toast", { detail: toast }));
};
