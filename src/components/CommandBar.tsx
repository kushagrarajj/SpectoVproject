import React, { useEffect, useRef, useState } from 'react';
import { MODE_META } from '../data/workspaceData';
import { UIPlan } from '../shared/uiPlan';
import { WorkspaceMode } from '../types';

interface CommandBarProps {
  mode: WorkspaceMode;
  activeCommand: string;
  activePlan: UIPlan | null;
  planSource: 'gemini' | 'fallback' | 'unknown_intent' | null;
  isLoading: boolean;
  errorMessage: string | null;
  fallbackNotice: string | null;
  onSubmitCommand: (commandText: string) => void;
  onQuickMorph: (target: WorkspaceMode, commandText?: string) => void;
  onRestoreOverview: () => void;
  onDismissError: () => void;
  onExportCustomerReport?: () => void;
}

const URGENCY_STYLES: Record<UIPlan['urgency'], string> = {
  low: 'bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-secondary dark:text-dark-secondary',
  medium: 'bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue',
  high: 'bg-warning-soft dark:bg-warning/15 text-warning-text dark:text-amber-300',
  critical: 'bg-danger-soft dark:bg-danger/15 text-danger-text dark:text-red-400',
};

/**
 * Returns the adaptation status label shown in the CommandBar status badge.
 * Exported so it can be unit-tested independently of the DOM renderer.
 */
export function getAdaptationStatusLabel(
  planSource: 'gemini' | 'fallback' | 'unknown_intent' | null
): string {
  if (planSource === 'gemini') return 'Adapted by Gemini AI';
  if (planSource === 'fallback') return 'Adapted using Safe Fallback';
  return 'Workspace adapted';
}

export const CommandBar: React.FC<CommandBarProps> = ({
  mode,
  activeCommand,
  activePlan,
  planSource,
  isLoading,
  errorMessage,
  fallbackNotice,
  onSubmitCommand,
  onQuickMorph,
  onRestoreOverview,
  onDismissError,
  onExportCustomerReport,
}) => {
  const [inputValue, setInputValue] = useState(
    activeCommand || MODE_META[mode].defaultCommand
  );
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(activeCommand || MODE_META[mode].defaultCommand);
  }, [mode, activeCommand]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    onSubmitCommand(inputValue);
  };

  const isAdapted = mode !== 'overview';
  const meta = MODE_META[mode];
  const displayedReasoning =
    activePlan && activePlan.mode === mode
      ? activePlan.reasoning
      : meta.adaptationSummary;

  return (
    <section
      aria-label="AI Command Bar"
      className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-md sm:p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
    >
      <form onSubmit={handleSubmit} className="flex items-center gap-gutter-sm sm:gap-gutter-md">
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded bg-electric-blue-soft dark:bg-electric-blue/15 flex items-center justify-center shrink-0">
          <span
            className="material-symbols-outlined text-[18px] sm:text-[20px] text-electric-blue-text dark:text-electric-blue"
            aria-hidden="true"
          >
            {isLoading ? 'progress_activity' : 'auto_awesome'}
          </span>
        </div>

        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          disabled={isLoading}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (errorMessage) onDismissError();
          }}
          placeholder="What would you like to accomplish today?"
          aria-label="Natural language workspace command"
          className="flex-1 min-w-0 bg-transparent border-0 font-body text-body-sm sm:text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted dark:placeholder:text-dark-muted focus:outline-none focus:ring-0 disabled:opacity-60"
        />

        <kbd className="hidden md:inline-flex items-center px-gutter-sm py-0.5 rounded-sm bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-border dark:border-dark-border font-mono text-mono-sm text-light-secondary dark:text-dark-secondary shrink-0">
          ⌘K
        </kbd>

        {isAdapted ? (
          <div className="flex items-center gap-gutter-sm shrink-0">
            {inputValue.trim() !== (activeCommand || meta.defaultCommand) && (
              <button
                type="submit"
                disabled={isLoading}
                className="whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5 px-gutter-md py-1.5 sm:py-gutter-sm rounded bg-electric-blue text-white hover:bg-electric-blue-hover font-label text-label-sm sm:text-label-lg transition-colors duration-state-change disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  auto_awesome
                </span>
                <span>{isLoading ? 'Adapting...' : 'Adapt'}</span>
              </button>
            )}
            <button
              type="button"
              disabled={isLoading}
              onClick={onRestoreOverview}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-gutter-sm px-gutter-md py-1.5 sm:py-gutter-sm rounded bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle font-label text-label-sm sm:text-label-lg text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                undo
              </span>
              <span className="hidden sm:inline">Undo Transformation</span>
              <span className="sm:hidden">Undo</span>
            </button>
          </div>
        ) : (
          <button
            type="submit"
            disabled={isLoading}
            className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-1.5 sm:py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue transition-colors duration-state-change disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[18px] hidden sm:inline" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-sm sm:text-label-lg hidden sm:inline">
              {isLoading ? 'Adapting...' : 'Adapt Workspace'}
            </span>
            <span className="font-label text-label-sm sm:hidden">
              {isLoading ? '...' : 'Go'}
            </span>
          </button>
        )}
      </form>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm rounded bg-danger-soft dark:bg-danger/15 border border-danger/30 text-danger-text dark:text-red-300 font-body text-body-sm"
        >
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={onDismissError}
            aria-label="Dismiss error"
            className="font-label text-label-sm hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {isAdapted ? (
        <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-border dark:border-dark-border">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-sm bg-success-soft dark:bg-success/15 text-success-text dark:text-green-400 font-label text-label-sm whitespace-nowrap">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  check_circle
                </span>
                <span>
                  {getAdaptationStatusLabel(planSource)}
                </span>
              </span>
              {activePlan && activePlan.mode === mode && (
                <span
                  className={`px-gutter-sm py-0.5 rounded-sm font-label text-label-sm capitalize whitespace-nowrap ${URGENCY_STYLES[activePlan.urgency]}`}
                >
                  Urgency: {activePlan.urgency}
                </span>
              )}
              <p className="font-body text-body-sm text-light-on-surface-subtle dark:text-dark-on-surface-subtle">
                {displayedReasoning}
              </p>
            </div>
            <div className="flex items-center gap-gutter-md shrink-0">
              {mode === 'customer' && onExportCustomerReport && (
                <button
                  type="button"
                  onClick={onExportCustomerReport}
                  className="px-gutter-md py-1 rounded bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue font-label text-label-sm hover:opacity-90 whitespace-nowrap transition-opacity"
                >
                  Export Report
                </button>
              )}
              <button
                type="button"
                onClick={onRestoreOverview}
                className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue hover:underline whitespace-nowrap"
              >
                Restore Original Dashboard
              </button>
            </div>
          </div>

          {planSource === 'fallback' && fallbackNotice && (
            <p
              role="status"
              className="font-body text-label-sm text-warning-text dark:text-amber-300"
            >
              Safe fallback active: {fallbackNotice}
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-border dark:border-dark-border">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm overflow-x-auto pb-0.5 sm:pb-0 sm:flex-wrap max-w-full">
              <span className="hidden sm:inline font-label text-label-sm text-light-muted dark:text-dark-muted mr-gutter-xs shrink-0">
                Suggested Actions:
              </span>
              <button
                type="button"
                disabled={isLoading}
                onClick={() =>
                  onQuickMorph('transaction', "Investigate today's failed transactions.")
                }
                className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-border dark:border-dark-border hover:border-electric-blue font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[14px] text-danger" aria-hidden="true">
                  error
                </span>
                <span>Investigate today&apos;s failed transactions.</span>
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={() =>
                  onQuickMorph(
                    'customer',
                    "Find our most valuable customers who haven't purchased in the last 30 days."
                  )
                }
                className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-border dark:border-dark-border hover:border-electric-blue font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[14px] text-electric-blue" aria-hidden="true">
                  person_search
                </span>
                <span>Find our most valuable customers.</span>
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={() =>
                  onQuickMorph('urgent', 'Show me everything that needs immediate attention.')
                }
                className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-gutter-md py-1 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-border dark:border-dark-border hover:border-electric-blue font-label text-label-sm text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[14px] text-warning" aria-hidden="true">
                  warning
                </span>
                <span>Show me everything requiring immediate attention.</span>
              </button>
            </div>
            <div className="hidden sm:flex items-center gap-gutter-sm shrink-0">
              <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue bg-electric-blue-soft dark:bg-electric-blue/15 px-gutter-sm py-0.5 rounded-sm whitespace-nowrap">
                MORPH AI ACTIVE
              </span>
            </div>
          </div>

          {planSource === 'fallback' && fallbackNotice && (
            <p
              role="status"
              className="font-body text-label-sm text-warning-text dark:text-amber-300"
            >
              Safe fallback active: {fallbackNotice}
            </p>
          )}
        </div>
      )}
    </section>
  );
};
