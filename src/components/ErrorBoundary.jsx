import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Application render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: '100dvh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            background: '#f8fbec',
            fontFamily: 'Inter, system-ui, sans-serif',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              maxWidth: '460px',
              background: '#ffffff',
              border: '1px solid #deeda8',
              borderRadius: '18px',
              padding: '32px 24px',
              boxShadow: '0 16px 40px rgba(11, 23, 18, 0.1)',
            }}
          >
            <h1 style={{ margin: '0 0 12px', fontSize: '24px', color: '#0b1712' }}>
              Something went wrong
            </h1>
            <p style={{ margin: '0 0 20px', color: '#4a5650', lineHeight: 1.6 }}>
              Please refresh the page or call us directly at{' '}
              <a href="tel:(267) 978-0263" style={{ color: '#078000', fontWeight: 700 }}>
                (267) 978-0263
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: '12px 24px',
                borderRadius: '999px',
                border: 0,
                background: '#078000',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '15px',
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
