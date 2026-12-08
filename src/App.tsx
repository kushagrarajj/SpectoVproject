import { useEffect, useState } from 'react';
import { AdaptiveWorkspaceRenderer } from './components/AdaptiveWorkspaceRenderer';
import { AppShell } from './components/AppShell';
import { CommandBar } from './components/CommandBar';
import { FeedbackBar } from './components/FeedbackBar';
import {
  CustomizeDrawer,
  HistoryModal,
  MorphOverlay,
} from './components/ModalsAndDrawers';
import {
  INITIAL_CUSTOMERS,
  INITIAL_HISTORY,
  INITIAL_NOTIFICATIONS,
  MODE_META,
} from './data/workspaceData';
import { requestMorphPlan } from './services/morphClient';
import {
  AllowedCustomerTab,
  AllowedTransactionTab,
  AllowedUrgentTab,
  UIPlan,
} from './shared/uiPlan';
import {
  NotificationItem,
  WorkspaceHistoryItem,
  WorkspaceMode,
  WorkspacePreferences,
} from './types';
import { buildFallbackPlan } from './utils/fallbackPlan';

const DEFAULT_PREFERENCES: WorkspacePreferences = {
  density: 'comfortable',
  highContrastBorders: false,
  reduceMotion: false,
  pinnedWidgets: [],
  hiddenWidgets: [],
  feedbackChoice: {
    overview: null,
    analytics: null,
    transaction: null,
    customer: null,
    urgent: null,
  },
};

export default function App() {
  const [mode, setMode] = useState<WorkspaceMode>('overview');
  const [activeCommand, setActiveCommand] = useState<string>('');
  const [activePlan, setActivePlan] = useState<UIPlan | null>(null);
  const [planSource, setPlanSource] = useState<'gemini' | 'fallback' | 'unknown_intent' | null>(null);
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);
  const [commandError, setCommandError] = useState<string | null>(null);
  const [isMorphing, setIsMorphing] = useState<boolean>(false);

  const [txnTab, setTxnTab] = useState<AllowedTransactionTab>('failed');
  const [customerTab, setCustomerTab] = useState<AllowedCustomerTab>('overview');
  const [urgentTab, setUrgentTab] = useState<AllowedUrgentTab>('alerts');
  const [globalSearch, setGlobalSearch] = useState('');
  const [hasManualDensityOverride, setHasManualDensityOverride] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('morph-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [preferences, setPreferences] = useState<WorkspacePreferences>(() => {
    try {
      const raw = localStorage.getItem('morph-prefs');
      if (raw) return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PREFERENCES;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(
    INITIAL_NOTIFICATIONS
  );
  const [history, setHistory] = useState<WorkspaceHistoryItem[]>(INITIAL_HISTORY);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  const [morphState, setMorphState] = useState<{
    visible: boolean;
    progress: number;
    statusStep: string;
    intentCopy: string;
  }>({
    visible: false,
    progress: 33,
    statusStep: 'Analyzing intent and restructuring layout...',
    intentCopy: '',
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('morph-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  useEffect(() => {
    const root = document.documentElement;
    if (preferences.highContrastBorders) root.classList.add('high-contrast-borders');
    else root.classList.remove('high-contrast-borders');

    if (preferences.reduceMotion) root.classList.add('reduce-motion');
    else root.classList.remove('reduce-motion');

    try {
      localStorage.setItem('morph-prefs', JSON.stringify(preferences));
    } catch {
      // ignore
    }
  }, [preferences]);

  const recordHistory = (
    targetMode: WorkspaceMode,
    commandText: string,
    titleOverride?: string
  ) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const item: WorkspaceHistoryItem = {
      id: `hist-${Date.now()}`,
      mode: targetMode,
      label:
        titleOverride ||
        (MODE_META[targetMode].title === 'Overview'
          ? 'Default Dashboard'
          : MODE_META[targetMode].title),
      command:
        commandText ||
        MODE_META[targetMode].defaultCommand ||
        'Standard overview workspace',
      timestamp: `Today, ${hh}:${mm}`,
    };
    setHistory((prev) => [item, ...prev.slice(0, 9)]);
  };

  const applyValidatedPlan = (
    plan: UIPlan,
    commandText: string,
    source: 'gemini' | 'fallback' | 'unknown_intent',
    notice?: string
  ) => {
    setMode(plan.mode);
    setActivePlan(plan);
    setPlanSource(source);
    setFallbackNotice(notice ?? null);
    setActiveCommand(plan.mode === 'overview' ? '' : commandText);
    setTxnTab(plan.transactionTab ?? 'failed');
    setCustomerTab(plan.customerTab ?? 'overview');
    setUrgentTab(plan.urgentTab ?? 'alerts');
    setGlobalSearch('');
    recordHistory(plan.mode, commandText, plan.title);
  };

  const restoreOverview = () => {
    setCommandError(null);
    setFallbackNotice(null);
    setActivePlan(null);
    setPlanSource(null);
    setMode('overview');
    setActiveCommand('');
    setGlobalSearch('');
    recordHistory('overview', 'Restored Default Dashboard', 'Default Dashboard');
  };

  const runGeminiCommand = async (commandText: string) => {
    setCommandError(null);
    const trimmed = commandText.trim();
    if (!trimmed) {
      setCommandError('Please enter a workspace command before adapting.');
      return;
    }

    setIsMorphing(true);
    setMorphState({
      visible: true,
      progress: 35,
      statusStep: 'Analyzing intent with MORPH AI...',
      intentCopy: `Interpreting: "${trimmed}"`,
    });

    const result = await requestMorphPlan(trimmed);

    if (!result.ok) {
      setIsMorphing(false);
      setMorphState((prev) => ({ ...prev, visible: false }));
      setCommandError(result.error);
      return;
    }

    // Unknown intent: the workspace has not changed. Show a clarification
    // message, keep the user's command in the input, and skip history.
    if (result.source === 'unknown_intent') {
      setIsMorphing(false);
      setMorphState((prev) => ({ ...prev, visible: false }));
      setCommandError(
        "I couldn't identify a supported workspace for this request. " +
        'Try asking about transactions, customers, operations, or business analytics.'
      );
      return;
    }

    const completeDelay = preferences.reduceMotion ? 50 : 320;
    setMorphState({
      visible: true,
      progress: 100,
      statusStep:
        result.source === 'gemini'
          ? 'Workspace adapted by Gemini AI.'
          : 'Workspace adapted via safe fallback.',
      intentCopy: result.plan.reasoning,
    });

    window.setTimeout(() => {
      applyValidatedPlan(
        result.plan,
        trimmed,
        result.source,
        result.fallbackReason
      );
      setMorphState((prev) => ({ ...prev, visible: false }));
      setIsMorphing(false);
    }, completeDelay);
  };

  const handleManualNavigate = (targetMode: WorkspaceMode) => {
    setCommandError(null);
    if (targetMode === 'overview') {
      restoreOverview();
      return;
    }
    const defaultCmd = MODE_META[targetMode].defaultCommand;
    const plan = buildFallbackPlan(defaultCmd);
    setMorphState({
      visible: true,
      progress: 40,
      statusStep: 'Restructuring workspace layout...',
      intentCopy: plan.reasoning,
    });

    const stepDelay = preferences.reduceMotion ? 20 : 180;
    const doneDelay = preferences.reduceMotion ? 60 : 420;

    window.setTimeout(() => {
      setMorphState((prev) => ({
        ...prev,
        progress: 100,
        statusStep: 'Workspace ready.',
      }));
    }, stepDelay);

    window.setTimeout(() => {
      setMode(targetMode);
      setActivePlan({ ...plan, mode: targetMode });
      setPlanSource(null);
      setFallbackNotice(null);
      setActiveCommand(defaultCmd);
      setTxnTab('failed');
      setCustomerTab('overview');
      setUrgentTab('alerts');
      setGlobalSearch('');
      recordHistory(targetMode, defaultCmd);
      setMorphState((prev) => ({ ...prev, visible: false }));
    }, doneDelay);
  };

  const handleQuickMorph = (target: WorkspaceMode, commandText?: string) => {
    if (commandText) {
      void runGeminiCommand(commandText);
    } else {
      handleManualNavigate(target);
    }
  };

  const handleExportCustomerReport = () => {
    const header =
      'Customer Name,Email,Lifetime Value,Last Purchase,Orders,Segment,Status\n';
    const rows = INITIAL_CUSTOMERS.map(
      (c) =>
        `"${c.name}","${c.email}","${c.ltv}","${c.lastPurchase}",${c.orders},"${c.segment}","${c.status}"`
    ).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'morph-ai-high-value-inactive-customers.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleNotificationClick = (item: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
    );
    handleManualNavigate(item.targetMode);
  };

  const handleRestoreHistory = (item: WorkspaceHistoryItem) => {
    setHistoryOpen(false);
    if (item.mode === 'overview') {
      restoreOverview();
      return;
    }
    void runGeminiCommand(item.command);
  };

  const handleUpdatePreferences = (
    updater: (prev: WorkspacePreferences) => WorkspacePreferences
  ) => {
    setPreferences((prev) => {
      const next = updater(prev);
      if (next.density !== prev.density) {
        setHasManualDensityOverride(true);
      }
      return next;
    });
  };

  const compact = preferences.density === 'compact';

  return (
    <>
      <AppShell
        mode={mode}
        isDark={isDark}
        compact={
          hasManualDensityOverride
            ? compact
            : activePlan?.mode === mode
              ? activePlan.density === 'compact'
              : compact
        }
        globalSearch={globalSearch}
        notifications={notifications}
        onGlobalSearchChange={setGlobalSearch}
        onNavigate={handleManualNavigate}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenHistory={() => setHistoryOpen(true)}
        onOpenCustomize={() => setCustomizeOpen(true)}
        onMarkAllNotificationsRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
        onNotificationClick={handleNotificationClick}
      >
        <CommandBar
          mode={mode}
          activeCommand={activeCommand}
          activePlan={activePlan}
          planSource={planSource}
          isLoading={isMorphing}
          errorMessage={commandError}
          fallbackNotice={fallbackNotice}
          onSubmitCommand={(cmd) => void runGeminiCommand(cmd)}
          onQuickMorph={handleQuickMorph}
          onRestoreOverview={restoreOverview}
          onDismissError={() => setCommandError(null)}
          onExportCustomerReport={handleExportCustomerReport}
        />

        <AdaptiveWorkspaceRenderer
          mode={mode}
          plan={activePlan}
          userCompact={compact}
          hasManualDensityOverride={hasManualDensityOverride}
          globalSearch={globalSearch}
          userHiddenWidgets={preferences.hiddenWidgets}
          notifications={notifications}
          txnTab={txnTab}
          customerTab={customerTab}
          urgentTab={urgentTab}
          onSelectTxnTab={setTxnTab}
          onSelectCustomerTab={setCustomerTab}
          onSelectUrgentTab={setUrgentTab}
          onOpenCustomize={() => setCustomizeOpen(true)}
          onNavigate={handleManualNavigate}
          onNotificationClick={handleNotificationClick}
        />

        {mode !== 'overview' && (
          <FeedbackBar
            mode={mode}
            selectedFeedback={preferences.feedbackChoice[mode]}
            isPinned={preferences.pinnedWidgets.includes(mode)}
            onSelectFeedback={(choice) =>
              setPreferences((prev) => ({
                ...prev,
                feedbackChoice: { ...prev.feedbackChoice, [mode]: choice },
              }))
            }
            onTogglePin={() =>
              setPreferences((prev) => ({
                ...prev,
                pinnedWidgets: prev.pinnedWidgets.includes(mode)
                  ? prev.pinnedWidgets.filter((m) => m !== mode)
                  : [...prev.pinnedWidgets, mode],
              }))
            }
            onHidePrimarySection={() =>
              setPreferences((prev) => ({
                ...prev,
                hiddenWidgets: prev.hiddenWidgets.includes('charts')
                  ? prev.hiddenWidgets
                  : [...prev.hiddenWidgets, 'charts'],
              }))
            }
            onOpenCustomize={() => setCustomizeOpen(true)}
          />
        )}
      </AppShell>

      <MorphOverlay
        visible={morphState.visible}
        progress={morphState.progress}
        statusStep={morphState.statusStep}
        intentCopy={morphState.intentCopy}
      />

      <CustomizeDrawer
        open={customizeOpen}
        preferences={preferences}
        onClose={() => setCustomizeOpen(false)}
        onUpdatePreferences={handleUpdatePreferences}
        onResetWidgets={() =>
          setPreferences((prev) => ({ ...prev, hiddenWidgets: [] }))
        }
      />

      <HistoryModal
        open={historyOpen}
        currentMode={mode}
        history={history}
        onClose={() => setHistoryOpen(false)}
        onRestore={handleRestoreHistory}
      />
    </>
  );
}
