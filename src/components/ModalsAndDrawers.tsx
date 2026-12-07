import React from 'react';
import {
  DensityMode,
  WorkspaceHistoryItem,
  WorkspaceMode,
  WorkspacePreferences,
} from '../types';

interface MorphOverlayProps {
  visible: boolean;
  progress: number;
  statusStep: string;
  intentCopy: string;
}

export const MorphOverlay: React.FC<MorphOverlayProps> = ({
  visible,
  progress,
  statusStep,
  intentCopy,
}) => {
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Adapting workspace"
      className="fixed inset-0 z-50 bg-light-background/90 dark:bg-dark-background/90 backdrop-blur-xs flex items-center justify-center p-gutter-2xl"
    >
      <div className="w-full max-w-lg bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-2xl shadow-lg flex flex-col gap-gutter-lg">
        <div className="flex items-center gap-gutter-md">
          <div className="w-10 h-10 rounded bg-electric-blue-soft dark:bg-electric-blue/15 flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[22px] text-electric-blue-text dark:text-electric-blue"
              aria-hidden="true"
            >
              auto_awesome
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              MORPH AI Adapting Interface
            </span>
            <span className="font-body text-body-sm text-light-muted dark:text-dark-muted">
              {statusStep}
            </span>
          </div>
        </div>

        <div className="w-full h-1.5 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle overflow-hidden">
          <div
            className="h-full bg-electric-blue rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {intentCopy && (
          <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
            {intentCopy}
          </p>
        )}
      </div>
    </div>
  );
};

interface CustomizeDrawerProps {
  open: boolean;
  preferences: WorkspacePreferences;
  onClose: () => void;
  onUpdatePreferences: (updater: (prev: WorkspacePreferences) => WorkspacePreferences) => void;
  onResetWidgets: () => void;
}

const WIDGET_LABELS: { id: string; label: string }[] = [
  { id: 'kpis', label: 'Key Performance Metrics' },
  { id: 'charts', label: 'Trend & Activity Charts' },
  { id: 'table', label: 'Primary Data Table' },
  { id: 'notifications', label: 'System Notifications & Tasks' },
];

export const CustomizeDrawer: React.FC<CustomizeDrawerProps> = ({
  open,
  preferences,
  onClose,
  onUpdatePreferences,
  onResetWidgets,
}) => {
  if (!open) return null;

  const setDensity = (density: DensityMode) => {
    onUpdatePreferences((prev) => ({ ...prev, density }));
  };

  const toggleWidgetVisibility = (id: string) => {
    onUpdatePreferences((prev) => {
      const hidden = prev.hiddenWidgets.includes(id)
        ? prev.hiddenWidgets.filter((item) => item !== id)
        : [...prev.hiddenWidgets, id];
      return { ...prev, hiddenWidgets: hidden };
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Workspace Personalization"
      className="fixed inset-0 z-50 flex justify-end bg-deep-navy/30"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm sm:w-96 min-h-screen bg-light-surface dark:bg-dark-surface border-l border-light-border dark:border-dark-border p-gutter-2xl flex flex-col justify-between gap-gutter-xl overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-gutter-xl">
          <header className="flex items-center justify-between pb-gutter-md border-b border-light-border dark:border-dark-border">
            <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Workspace Personalization
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close personalization panel"
              className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </header>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Information Density
            </span>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => setDensity('comfortable')}
                className={`px-gutter-md py-gutter-sm rounded border font-label text-label-lg transition-colors ${
                  preferences.density === 'comfortable'
                    ? 'border-electric-blue bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue'
                    : 'border-light-border dark:border-dark-border text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                }`}
              >
                Comfortable
              </button>
              <button
                type="button"
                onClick={() => setDensity('compact')}
                className={`px-gutter-md py-gutter-sm rounded border font-label text-label-lg transition-colors ${
                  preferences.density === 'compact'
                    ? 'border-electric-blue bg-electric-blue-soft dark:bg-electric-blue/15 text-electric-blue-text dark:text-electric-blue'
                    : 'border-light-border dark:border-dark-border text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                }`}
              >
                Compact
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
              Accessibility Preferences
            </span>
            <label className="flex items-center justify-between py-gutter-xs cursor-pointer">
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                High-Contrast Borders
              </span>
              <input
                type="checkbox"
                checked={preferences.highContrastBorders}
                onChange={(e) =>
                  onUpdatePreferences((prev) => ({
                    ...prev,
                    highContrastBorders: e.target.checked,
                  }))
                }
                className="w-4 h-4 rounded border-light-border text-electric-blue focus:ring-electric-blue"
              />
            </label>
            <label className="flex items-center justify-between py-gutter-xs cursor-pointer">
              <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                Reduce Motion Transitions
              </span>
              <input
                type="checkbox"
                checked={preferences.reduceMotion}
                onChange={(e) =>
                  onUpdatePreferences((prev) => ({
                    ...prev,
                    reduceMotion: e.target.checked,
                  }))
                }
                className="w-4 h-4 rounded border-light-border text-electric-blue focus:ring-electric-blue"
              />
            </label>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Visible Sections
              </span>
              {preferences.hiddenWidgets.length > 0 && (
                <button
                  type="button"
                  onClick={onResetWidgets}
                  className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue hover:underline"
                >
                  Restore all
                </button>
              )}
            </div>
            <div className="flex flex-col gap-gutter-xs">
              {WIDGET_LABELS.map((w) => {
                const visible = !preferences.hiddenWidgets.includes(w.id);
                return (
                  <label
                    key={w.id}
                    className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle cursor-pointer"
                  >
                    <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                      {w.label}
                    </span>
                    <input
                      type="checkbox"
                      checked={visible}
                      onChange={() => toggleWidgetVisibility(w.id)}
                      className="w-4 h-4 rounded border-light-border text-electric-blue focus:ring-electric-blue"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-gutter-sm rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
        >
          Save Preferences
        </button>
      </div>
    </div>
  );
};

interface HistoryModalProps {
  open: boolean;
  currentMode: WorkspaceMode;
  history: WorkspaceHistoryItem[];
  onClose: () => void;
  onRestore: (item: WorkspaceHistoryItem) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  open,
  currentMode,
  history,
  onClose,
  onRestore,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Workspace History"
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/30 p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-xl shadow-lg flex flex-col gap-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between pb-gutter-sm border-b border-light-border dark:border-dark-border">
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Workspace History
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close history"
            className="w-8 h-8 rounded border border-light-border dark:border-dark-border flex items-center justify-center text-light-secondary dark:text-dark-secondary hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </header>

        <ul className="flex flex-col gap-gutter-sm max-h-80 overflow-y-auto">
          {history.map((item, idx) => {
            const isCurrent = idx === 0 && item.mode === currentMode;
            return (
              <li
                key={item.id}
                className={`flex items-center justify-between gap-gutter-md p-gutter-md rounded border ${
                  isCurrent
                    ? 'bg-light-surface-subtle dark:bg-dark-surface-subtle border-transparent'
                    : 'border-light-border dark:border-dark-border'
                }`}
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-body text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                    {item.label}
                  </span>
                  <span className="font-body text-label-sm text-light-muted dark:text-dark-muted truncate">
                    {item.timestamp} · {item.command}
                  </span>
                </div>
                {isCurrent ? (
                  <span className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue shrink-0">
                    Current
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRestore(item)}
                    className="font-label text-label-sm text-electric-blue-text dark:text-electric-blue hover:underline shrink-0"
                  >
                    Restore
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
