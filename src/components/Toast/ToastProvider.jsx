import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ToastContext = createContext({ notify: () => {} });

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const notify = useCallback((message, type = 'success') => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 4500);
  }, []);
  useEffect(() => {
    const browserAlert = window.alert;
    window.alert = (message) => notify(String(message), 'info');
    return () => { window.alert = browserAlert; };
  }, [notify]);
  return <ToastContext.Provider value={{ notify }}>
    {children}
    <div className="toast-stack" aria-live="polite">{toasts.map((toast) => <div key={toast.id} className={`toast toast-${toast.type}`} role="status"><span>{toast.message}</span><button aria-label="Dismiss notification" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}>×</button></div>)}</div>
  </ToastContext.Provider>;
};

export const useToast = () => useContext(ToastContext);
