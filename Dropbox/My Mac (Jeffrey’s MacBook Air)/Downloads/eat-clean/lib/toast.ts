// Global toast management system
type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastState {
  isVisible: boolean;
  message: string;
  type: ToastType;
  duration: number;
}

type ToastListener = (state: ToastState) => void;

class ToastManager {
  private listeners: ToastListener[] = [];
  private currentToast: ToastState = {
    isVisible: false,
    message: '',
    type: 'info',
    duration: 3000,
  };

  subscribe(listener: ToastListener) {
    this.listeners.push(listener);
    // Immediately call with current state
    listener(this.currentToast);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener(this.currentToast));
  }

  show(message: string, type: ToastType = 'info', duration: number = 3000) {
    this.currentToast = {
      isVisible: true,
      message,
      type,
      duration,
    };
    this.notify();
  }

  hide() {
    this.currentToast = {
      ...this.currentToast,
      isVisible: false,
    };
    this.notify();
  }

  // Convenience methods
  success(message: string, duration?: number) {
    this.show(message, 'success', duration);
  }

  error(message: string, duration?: number) {
    this.show(message, 'error', duration);
  }

  info(message: string, duration?: number) {
    this.show(message, 'info', duration);
  }

  warning(message: string, duration?: number) {
    this.show(message, 'warning', duration);
  }
}

// Create singleton instance
const toastManager = new ToastManager();

// Export convenience functions
export const showToast = (message: string, type?: ToastType, duration?: number) => 
  toastManager.show(message, type, duration);

export const showSuccess = (message: string, duration?: number) => 
  toastManager.success(message, duration);

export const showError = (message: string, duration?: number) => 
  toastManager.error(message, duration);

export const showInfo = (message: string, duration?: number) => 
  toastManager.info(message, duration);

export const showWarning = (message: string, duration?: number) => 
  toastManager.warning(message, duration);

export const hideToast = () => toastManager.hide();

// Export for use in components that need to listen to toast state
export const subscribeToToast = (listener: ToastListener) => 
  toastManager.subscribe(listener);

// Export types for components
export type { ToastState, ToastType };
