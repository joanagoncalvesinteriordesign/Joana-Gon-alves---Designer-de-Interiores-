import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Ocorreu um erro inesperado na aplicação.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendly = 'Ocorreu um problema de ligação ou permissão ao carregar os dados.';
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendly = parsed.error;
        }
      } catch {
        friendly = this.state.message;
      }

      return (
        <div className="min-h-screen bg-white text-[#2B2B2B] flex items-center justify-center p-6">
          <div className="max-w-lg w-full border border-[#555555]/20 p-8 bg-[#F7F7F7]">
            <p className="text-xs uppercase tracking-[0.2em] text-[#555555] mb-3">
              Aviso de Sistema
            </p>
            <h1 className="text-2xl font-semibold tracking-tight mb-3">
              Não foi possível concluir a operação
            </h1>
            <p className="text-sm text-[#555555] leading-relaxed mb-6">{friendly}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 bg-[#2B2B2B] text-white text-xs uppercase tracking-[0.15em] hover:bg-[#555555] transition-colors cursor-pointer"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
