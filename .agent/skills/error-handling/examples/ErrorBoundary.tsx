import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
    children?: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    errorMsg: string;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        errorMsg: ''
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, errorMsg: error.message };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        // Log to external service like Sentry
        console.error('Uncaught error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }
            return (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-rose-50 rounded-lg">
                    <h2 className="text-xl font-cormorant font-bold text-rose-900 mb-2">Ops! Tivemos um problema inesperado.</h2>
                    <p className="text-rose-700 text-sm mb-4">
                        Pedimos desculpas pelo inconveniente. Nossa equipe já foi notificada e está trabalhando para resolver.
                    </p>
                    <button
                        onClick={() => this.setState({ hasError: false })}
                        className="px-4 py-2 bg-rose-900 text-white rounded-md hover:bg-rose-800 transition-colors"
                    >
                        Tentar novamente
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
