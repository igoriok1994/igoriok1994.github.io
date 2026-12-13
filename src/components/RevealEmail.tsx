import { useState } from 'react';
import { Copy, Check, Eye, Mail } from 'lucide-react';

interface RevealEmailProps {
  user: string;
  domain: string;
  variant?: 'inline' | 'card' | 'horizontal';
  label?: string;
  className?: string;
}

export default function RevealEmail({
  user,
  domain,
  variant = 'inline',
  label = 'Reveal email',
  className = '',
}: RevealEmailProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = revealed ? `${user}@${domain}` : '';

  const handleCopy = async () => {
    const value = `${user}@${domain}`;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (variant === 'horizontal') {
    return (
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}>
        <div className="flex items-center gap-4 min-w-0">
          <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 shrink-0">
            <Mail className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Email Address
            </span>
            {revealed ? (
              <div className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
                <a
                  href={`mailto:${email}`}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {email}
                </a>
              </div>
            ) : (
              <div className="text-base sm:text-lg font-semibold text-slate-500 dark:text-slate-400">
                Hidden to prevent spam
              </div>
            )}
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Direct inbox. Responses usually within 24 hours.
            </p>
          </div>
        </div>

        <div className="shrink-0">
          {revealed ? (
            <button
              type="button"
              onClick={handleCopy}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                copied
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                  <span>Copy</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    if (!revealed) {
      return (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors cursor-pointer ${className}`}
        >
          <Eye className="w-4 h-4" />
          <span>{label}</span>
        </button>
      );
    }

    return (
      <div className={`flex flex-wrap items-center gap-3 ${className}`}>
        <a
          href={`mailto:${email}`}
          className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          {email}
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
            copied
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
          }`}
          title="Copy email to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    );
  }

  if (!revealed) {
    return (
      <button
        type="button"
        onClick={() => setRevealed(true)}
        className={`inline-flex items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer ${className}`}
      >
        <span>{label}</span>
      </button>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1.5 min-w-0 ${className}`}>
      <a
        href={`mailto:${email}`}
        className="font-medium hover:underline hover:text-indigo-600 dark:hover:text-indigo-400 truncate"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="p-0.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer shrink-0"
        aria-label="Copy email"
        title={copied ? 'Copied!' : 'Copy email'}
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-500" />
        ) : (
          <Copy className="w-3.5 h-3.5" />
        )}
      </button>
    </span>
  );
}
