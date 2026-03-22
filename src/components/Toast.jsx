import React, { useState, useEffect } from 'react'

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onClose) onClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const bgColor = {
    success: 'bg-success',
    error: 'bg-error',
    info: 'bg-accent',
    warning: 'bg-warning',
  }[type]

  return (
    <div className={`fixed bottom-4 right-4 px-4 py-3 rounded-lg text-white ${bgColor} shadow-lg z-50 animate-fadeIn`}>
      {message}
    </div>
  )
}

const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}

export { Toast, ToastContainer }
export default Toast
