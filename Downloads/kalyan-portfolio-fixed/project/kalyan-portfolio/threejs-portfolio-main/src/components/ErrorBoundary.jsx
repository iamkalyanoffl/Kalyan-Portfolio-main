import { Component } from 'react';

/**
 * Generic React error boundary.
 *
 * React Three Fiber's <Canvas> renders its children through its own
 * reconciler, but errors thrown while rendering (e.g. a GLTFLoader
 * rejecting because an asset 404s or the host is unreachable) still
 * propagate up to the nearest enclosing React error boundary in the
 * DOM tree. Wrapping each <Canvas> in this component means a broken
 * 3D asset only takes down that one section instead of unmounting
 * the entire app and leaving a blank page.
 *
 * Usage:
 *   <ErrorBoundary fallback={<MyFallback />}>
 *     <Canvas>...</Canvas>
 *   </ErrorBoundary>
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Surface the error in the console for debugging without crashing the UI.
    console.error('[ErrorBoundary] Caught an error in a 3D scene:', error, errorInfo);
  }

  componentDidUpdate(prevProps) {
    // Allow a parent to force a retry (e.g. when props.resetKey changes)
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div
            style={{
              width: '100%',
              height: '100%',
              minHeight: 200,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#AFB0B6',
              fontSize: 14,
              textAlign: 'center',
              padding: 16,
            }}
          >
            Something went wrong loading this 3D scene.
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
