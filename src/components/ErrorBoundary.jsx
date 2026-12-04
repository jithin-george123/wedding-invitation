import React from 'react';
import { RefreshCw, AlertTriangle, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Wedding Invitation ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    try {
      localStorage.removeItem('kayal_wedding_custom_data');
    } catch (e) {}
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F2EB] flex items-center justify-center p-6 text-[#3A4034] font-body">
          <div className="max-w-lg w-full bg-[#F6F4ED] border border-[#A3894F]/40 p-2 shadow-xl text-center">
            <div className="border border-[#D5D7C6] p-8">
              <div className="w-16 h-16 rounded-full bg-[#4C5A44]/10 flex items-center justify-center mx-auto mb-4 text-[#A3894F]">
                <AlertTriangle size={30} />
              </div>
              <h1 className="text-2xl font-display text-[#414A39] mb-2 tracking-wide">
                Wedding Invitation Loading Notice
              </h1>
              <p className="text-sm font-body font-light text-[#7B8271] mb-4 leading-relaxed">
                The invitation encountered a temporary loading hiccup. You can refresh or restore defaults to continue viewing.
              </p>
              {this.state.error && (
                <pre className="text-left bg-white/80 p-3 text-xs font-mono text-red-700 overflow-x-auto mb-6 border border-red-200">
                  {this.state.error.toString()}
                </pre>
              )}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#4C5A44] text-[#F6F4ED] font-body text-xs font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-[#414A39] transition-colors cursor-pointer"
                >
                  <RefreshCw size={14} />
                  Refresh Invitation
                </button>
                <button
                  type="button"
                  onClick={this.handleReset}
                  className="w-full sm:w-auto px-6 py-2.5 bg-transparent border border-[#D5D7C6] text-[#3A4034] font-body text-xs font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:border-[#4C5A44] hover:text-[#4C5A44] transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} />
                  Restore Defaults
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
