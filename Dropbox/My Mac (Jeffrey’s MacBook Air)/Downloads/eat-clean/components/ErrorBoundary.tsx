import React, { Component, ReactNode } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import Icon from './Icon';
import ThemedText from './ThemedText';
import { Button } from './Button';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log the error to console in development
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // In production, you might want to send this to an error reporting service
    // Example: Sentry.captureException(error, { extra: errorInfo });
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  private handleReload = () => {
    // For Expo, we can use Updates API to reload
    // For now, just reset the error state
    this.setState({ hasError: false, error: undefined });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <View className="flex-1 bg-background p-6 justify-center items-center">
          <View className="items-center max-w-sm">
            <Icon 
              name="AlertTriangle" 
              size={64} 
              className="text-red-500 mb-6"
            />
            
            <ThemedText className="text-xl font-bold text-center mb-2">
              Something went wrong
            </ThemedText>
            
            <ThemedText className="text-base text-center text-gray-600 dark:text-gray-400 mb-6">
              We encountered an unexpected error. Don't worry, your data is safe.
            </ThemedText>
            
            {__DEV__ && this.state.error && (
              <View className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6 w-full">
                <ThemedText className="text-xs font-mono text-red-600 dark:text-red-400">
                  {this.state.error.name}: {this.state.error.message}
                </ThemedText>
              </View>
            )}
            
            <View className="gap-3 w-full">
              <Button
                title="Try Again"
                onPress={this.handleRetry}
                variant="primary"
                iconStart="RefreshCw"
              />
              
              <Button
                title="Reload App"
                onPress={this.handleReload}
                variant="outline"
                iconStart="RotateCcw"
              />
            </View>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
