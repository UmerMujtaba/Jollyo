import React from 'react';
import crashlytics from '@react-native-firebase/crashlytics';
import { ErrorState } from './StateViews';

// Catches render crashes anywhere below it, reports to Crashlytics, and shows a friendly retry screen.
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    try {
      crashlytics().log(info?.componentStack || 'no stack');
      crashlytics().recordError(error);
    } catch (e) {
      // Crashlytics unavailable: nothing else to do.
    }
  }
  reset = () => this.setState({ hasError: false });
  render() {
    if (this.state.hasError) {
      return <ErrorState title="Kiddu tripped over!" message="Something went wrong. Let's try that again." onRetry={this.reset} />;
    }
    return this.props.children;
  }
}
export default ErrorBoundary;
