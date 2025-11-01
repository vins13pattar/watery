import * as React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Button } from '@/components/ui/button';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; resetError: () => void }>;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  resetError = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) {
        const Fallback = this.props.fallback;
        return <Fallback error={this.state.error} resetError={this.resetError} />;
      }

      return (
        <View className="flex-1 items-center justify-center bg-gray-50 p-4 dark:bg-gray-900">
          <ScrollView contentContainerStyle={{ alignItems: 'center', justifyContent: 'center' }}>
            <Text className="mb-4 text-6xl">😕</Text>
            <Text className="mb-2 text-xl font-semibold text-gray-900 dark:text-gray-100">
              Something went wrong
            </Text>
            <Text className="mb-4 text-center text-sm text-gray-600 dark:text-gray-400">
              {this.state.error.message || 'An unexpected error occurred'}
            </Text>
            <Button onPress={this.resetError}>Try Again</Button>
          </ScrollView>
        </View>
      );
    }

    return this.props.children;
  }
}

