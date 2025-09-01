import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

import Toast from './Toast';
import { subscribeToToast, hideToast, type ToastState } from '../lib/toast';

interface ToastProviderProps {
  children: React.ReactNode;
}

export default function ToastProvider({ children }: ToastProviderProps) {
  const [toastState, setToastState] = useState<ToastState>({
    isVisible: false,
    message: '',
    type: 'info',
    duration: 3000,
  });

  useEffect(() => {
    const unsubscribe = subscribeToToast(setToastState);
    return unsubscribe;
  }, []);

  const handleToastHide = () => {
    hideToast();
  };

  return (
    <View style={{ flex: 1 }}>
      {children}
      <Toast
        isVisible={toastState.isVisible}
        message={toastState.message}
        type={toastState.type}
        duration={toastState.duration}
        onHide={handleToastHide}
      />
    </View>
  );
}
