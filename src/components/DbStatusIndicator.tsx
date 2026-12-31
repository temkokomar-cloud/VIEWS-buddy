import React, { useCallback, useEffect, useState } from 'react';
import { Database, RefreshCw } from 'lucide-react';

interface DbHealthResponse {
  status: 'connected' | 'disconnected' | 'degraded';
  latency_ms?: number;
  message?: string;
}

interface DbStatusIndicatorProps {
  apiUrl?: string;
  pollIntervalMs?: number;
}

export const DbStatusIndicator: React.FC<DbStatusIndicatorProps> = ({
  apiUrl = '/api/admin/health/db',
  pollIntervalMs = 30000,
}) => {
  const [status, setStatus] = useState<'connected' | 'disconnected' | 'loading'>('loading');
  const [latency, setLatency] = useState<number | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const checkHealth = useCallback(async (signal?: AbortSignal) => {
    setIsRefreshing(true);
    try {
      const token = localStorage.getItem('access_token');
      const headers: HeadersInit = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(apiUrl, { headers, signal });
      if (!response.ok) {
        setStatus('disconnected');
        setLatency(null);
        return;
      }

      const data: DbHealthResponse = await response.json();
      setStatus(data.status === 'connected' ? 'connected' : 'disconnected');
      setLatency(data.latency_ms ?? null);
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setStatus('disconnected');
        setLatency(null);
      }
    } finally {
      setIsRefreshing(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    const controller = new AbortController();
    checkHealth(controller.signal);

    const interval = setInterval(() => {
      checkHealth(controller.signal);
    }, pollIntervalMs);

    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, [checkHealth, pollIntervalMs]);

  const statusConfig = {
    loading: {
      dot: 'bg-yellow-400 animate-pulse',
      text: 'Checking DB...',
      badge: 'border-yellow-200 bg-yellow-50 text-yellow-700',
    },
    connected: {
      dot: 'bg-emerald-500',
      text: latency !== null ? `DB Online (${latency}ms)` : 'DB Online',
      badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    },
    disconnected: {
      dot: 'bg-red-500',
      text: 'DB Offline',
      badge: 'border-red-200 bg-red-50 text-red-700',
    },
  };

  const current = statusConfig[status];

  return (
    <button
      type="button"
      onClick={() => checkHealth()}
      disabled={isRefreshing}
      title="Click to refresh database status"
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-opacity hover:opacity-85 disabled:cursor-wait ${current.badge}`}
    >
      <Database className="h-3.5 w-3.5" />
      <span className={`h-2 w-2 rounded-full ${current.dot}`} />
      <span>{current.text}</span>
      <RefreshCw className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} />
    </button>
  );
};

export default DbStatusIndicator;