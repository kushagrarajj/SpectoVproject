import React, { useState } from 'react';
import { WorkspaceMode } from '../types';

interface FeedbackBarProps {
  mode: WorkspaceMode;
  selectedFeedback: 'helpful' | 'not-helpful' | null;
  isPinned: boolean;
  onSelectFeedback: (choice: 'helpful' | 'not-helpful') => void;
  onTogglePin: () => void;
  onHidePrimarySection: () => void;
  onOpenCustomize: () => void;
}

export const FeedbackBar: React.FC<FeedbackBarProps> = ({
  selectedFeedback,
  isPinned,
  onSelectFeedback,
  onTogglePin,
  onHidePrimarySection,
  onOpenCustomize,
}) => {
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <section
      aria-label="Workspace Feedback"
      className="bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border rounded-md p-gutter-lg shadow-sm flex flex-wrap items-center justify-between gap-gutter-lg"
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          Did this workspace help you accomplish your task?
        </span>
        <span className="font-body text-body-sm text-light-muted dark:text-dark-muted">
          Your feedback helps MORPH AI improve future workspace arrangements.
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm">
        <button
          type="button"
          onClick={() => onSelectFeedback('helpful')}
          className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border font-label text-label-sm transition-colors whitespace-nowrap ${
            selectedFeedback === 'helpful'
              ? 'bg-electric-blue-soft dark:bg-electric-blue/15 border-electric-blue text-electric-blue-text dark:text-electric-blue'
              : 'border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:border-electric-blue'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            thumb_up
          </span>
          <span>Helpful</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectFeedback('not-helpful')}
          className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border font-label text-label-sm transition-colors whitespace-nowrap ${
            selectedFeedback === 'not-helpful'
              ? 'bg-danger-soft dark:bg-danger/15 border-danger text-danger-text dark:text-red-400'
              : 'border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:border-danger'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            thumb_down
          </span>
          <span>Not Helpful</span>
        </button>

        <button
          type="button"
          onClick={onTogglePin}
          className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border font-label text-label-sm transition-colors whitespace-nowrap ${
            isPinned
              ? 'bg-electric-blue-soft dark:bg-electric-blue/15 border-electric-blue text-electric-blue-text dark:text-electric-blue'
              : 'border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            push_pin
          </span>
          <span>{isPinned ? 'Pinned' : 'Pin Component'}</span>
        </button>

        <button
          type="button"
          onClick={onHidePrimarySection}
          className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle font-label text-label-sm transition-colors whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            visibility_off
          </span>
          <span>Hide Component</span>
        </button>

        <button
          type="button"
          onClick={onOpenCustomize}
          className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border border-light-border dark:border-dark-border text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle font-label text-label-sm transition-colors whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            tune
          </span>
          <span>Customize Layout</span>
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="px-gutter-md py-1.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          {savedNotice ? 'Preference Saved ✓' : 'Save Preference'}
        </button>
      </div>
    </section>
  );
};
