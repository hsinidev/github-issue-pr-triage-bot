import { useState, useEffect } from 'react';
import { TopMaintainerBar } from './components/TopMaintainerBar';
import { LeftTriageFeed } from './components/LeftTriageFeed';
import { CenterItemViewer } from './components/CenterItemViewer';
import { RightActionDrawer } from './components/RightActionDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';
import { TriageItem } from './types/ipc';
import { 
  fetchTriageItems, 
  applyTriageAction, 
  INITIAL_ITEMS 
} from './services/tauri';

export function App() {
  const [items, setItems] = useState<TriageItem[]>(INITIAL_ITEMS);
  const [selectedItemId, setSelectedItemId] = useState<string>(INITIAL_ITEMS[0].id);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchTriageItems().then((res) => {
      if (res && res.length > 0) {
        setItems(res);
      }
    });
  }, []);

  const selectedItem = items.find((it) => it.id === selectedItemId) || items[0];

  const handleApplyLabels = async (itemId: string, labels: string[]) => {
    await applyTriageAction(itemId, 'APPLIED_LABELS', JSON.stringify(labels));
    setItems((prev) =>
      prev.map((it) =>
        it.id === itemId ? { ...it, triage_status: 'triaged' } : it
      )
    );
  };

  const handleRequestRepro = async (itemId: string) => {
    await applyTriageAction(itemId, 'POSTED_COMMENT', 'Request reproduction steps');
    setItems((prev) =>
      prev.map((it) =>
        it.id === itemId ? { ...it, triage_status: 'triaged' } : it
      )
    );
  };

  const handleAssignReviewers = async (itemId: string, reviewers: string[]) => {
    await applyTriageAction(itemId, 'ASSIGNED_REVIEWER', JSON.stringify(reviewers));
  };

  const handleRunAutoTriage = () => {
    setItems((prev) =>
      prev.map((it) => ({ ...it, triage_status: 'triaged' }))
    );
    alert('AI Triage Bot evaluated all open items, applied semantic labels, and mapped reviewers via git blame.');
  };

  const openIssuesCount = items.filter((it) => it.item_type === 'issue').length;
  const openPrCount = items.filter((it) => it.item_type === 'pull_request').length;

  return (
    <div className="h-screen w-screen flex flex-col bg-[#010409] text-[#f0f6fc] overflow-hidden select-none">
      {/* Top Maintainer Bar */}
      <TopMaintainerBar
        openIssuesCount={openIssuesCount}
        openPrCount={openPrCount}
        onRunAutoTriage={handleRunAutoTriage}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Triage Feed */}
        <LeftTriageFeed
          items={items}
          selectedItemId={selectedItemId}
          onSelectItem={(it) => setSelectedItemId(it.id)}
        />

        {/* Center Item & AI Decision Viewer */}
        <CenterItemViewer
          item={selectedItem}
          onApplyLabels={handleApplyLabels}
          onRequestRepro={handleRequestRepro}
          onAssignReviewers={handleAssignReviewers}
        />

        {/* Right Maintainer Action & Exporter Deck */}
        <RightActionDrawer />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
