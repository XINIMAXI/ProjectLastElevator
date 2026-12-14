import React, { useEffect } from 'react';
import { Sparkles, BookOpen, X } from 'lucide-react';
import { useGame } from './hooks/useGame';
import { MainMenu } from './components/MainMenu';
import { StatusBar } from './components/StatusBar';
import { MissionPanel } from './components/MissionPanel';
import { ElevatorDisplay } from './components/ElevatorDisplay';
import { InvestigationLog } from './components/InvestigationLog';
import { PassengerPanel } from './components/PassengerPanel';
import { ActionPanel } from './components/ActionPanel';
import { SideMenuRail } from './components/SideMenuRail';
import { EventModal } from './components/EventModal';
import { GameOverScreen } from './components/GameOverScreen';
import { SettingsPanel } from './components/SettingsPanel';
import { CreditsModal } from './components/CreditsModal';
import { CollectionScreen } from './components/CollectionScreen';

export default function App() {
  const {
    state,
    collection,
    lastRunPayout,
    selectedFloor,
    setSelectedFloor,
    currentPassenger,
    showSettings,
    setShowSettings,
    showCredits,
    setShowCredits,
    showArchive,
    setShowArchive,
    hasSaveGame,
    legacyNotice,
    dismissLegacyNotice,
    dismissLoreNotice,
    purchasePack,
    resetCollection,
    startNewGame,
    replaySameSeed,
    continueGame,
    handleInspect,
    handleQuestion,
    handleAdmit,
    handleReject,
    handleTravel,
    handleEmergency,
    handleRingSoulBell,
    handleActivateB1Generator,
    handleEventChoice,
    updateSettings,
    toggleSound,
    returnToMainMenu,
  } = useGame();

  const isMenu = state.gameStatus === 'MENU';
  const isGameOver = state.gameStatus === 'WON' || state.gameStatus === 'LOST';

  // Auto-dismiss floating lore toast so it never lingers or obscures controls
  useEffect(() => {
    if (!state.recentLoreNotice) return;
    const timer = setTimeout(() => {
      dismissLoreNotice();
    }, 5500);
    return () => clearTimeout(timer);
  }, [state.recentLoreNotice, dismissLoreNotice]);

  return (
    <div className="relative h-[100dvh] w-full bg-[#05070A] flex items-center justify-center lg:p-4 text-[#E4E7ED] font-['Chakra_Petch',monospace] overflow-hidden">
      {/* Background Ambience Layer */}
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#1C2430_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Main Terminal Frame */}
      <main className="relative w-full max-w-[1140px] h-[100dvh] lg:h-[850px] lg:max-h-[95dvh] bg-[#090B10] lg:border-2 lg:border-[#1C2430] flex flex-col justify-between shadow-2xl overflow-hidden">
        {/* Subtle Scanlines Overlay */}
        <div className="absolute inset-0 scanlines-overlay z-30 pointer-events-none opacity-30" />

        {isMenu ? (
          <MainMenu
            hasSaveGame={hasSaveGame}
            collection={collection}
            legacyNotice={legacyNotice}
            onDismissNotice={dismissLegacyNotice}
            onNewGame={startNewGame}
            onContinue={continueGame}
            onOpenArchive={() => setShowArchive(true)}
            onOpenSettings={() => setShowSettings(true)}
            onOpenCredits={() => setShowCredits(true)}
          />
        ) : (
          /* Cockpit: Left Navigation Menu Rail + Right Full-Viewport Stage */
          <div className="relative w-full flex-1 flex flex-row h-full overflow-hidden">
            {/* LEFT NAVIGATION MENU RAIL */}
            <SideMenuRail
              state={state}
              collection={collection}
              onOpenArchive={() => setShowArchive(true)}
              onToggleSound={toggleSound}
              onOpenSettings={() => setShowSettings(true)}
              onOpenCredits={() => setShowCredits(true)}
              onMainMenu={returnToMainMenu}
            />

            {/* RIGHT MAIN VIEWPORT */}
            <div className="relative flex-1 min-w-0 flex flex-col h-full overflow-hidden">
              {/* Top Status, Mission & Slim Floor Strip */}
              <StatusBar state={state} />
              <MissionPanel state={state} />
              <ElevatorDisplay state={state} />

              {/* Non-Layout-Shifting Floating Story / Liberation Toast */}
              {state.recentLoreNotice && (
                <div
                  role="status"
                  className={`absolute top-[74px] left-2 right-2 md:left-auto md:right-3 md:max-w-md z-30 px-2.5 py-1.5 border shadow-xl flex items-center justify-between gap-2 text-xs font-mono ${
                    state.recentLoreNotice.isCaseCleared
                      ? 'bg-[#142921]/95 border-[#70A88A] text-[#E4E7ED]'
                      : 'bg-[#2E2413]/95 border-[#D8A34B] text-[#E4E7ED]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    {state.recentLoreNotice.isCaseCleared ? (
                      <Sparkles className="w-4 h-4 text-[#70A88A] shrink-0" />
                    ) : (
                      <BookOpen className="w-4 h-4 text-[#D8A34B] shrink-0" />
                    )}
                    <span className="truncate">
                      {state.recentLoreNotice.isCaseCleared ? (
                        <>
                          <strong className="text-[#70A88A]">
                            ปลดปล่อยสำเร็จ [{state.recentLoreNotice.caseCode}]!
                          </strong>{' '}
                          {state.recentLoreNotice.caseTitle}
                        </>
                      ) : (
                        <>
                          <strong className="text-[#D8A34B]">
                            เบาะแส [{state.recentLoreNotice.caseCode}]:
                          </strong>{' '}
                          {state.recentLoreNotice.fragmentTitle}
                        </>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowArchive(true)}
                      className="px-1.5 py-0.5 bg-[#090B10] border border-[#2C384D] text-[10px] text-[#D8A34B] hover:text-[#E4E7ED]"
                    >
                      เปิดแฟ้ม
                    </button>
                    <button
                      type="button"
                      onClick={dismissLoreNotice}
                      aria-label="ปิดการแจ้งเตือนเบาะแส"
                      className="text-[#8994A5] hover:text-[#E4E7ED]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Middle Split Stage: Waiting Passenger + Investigation Log (Zero outer scroll) */}
              <div className="flex-1 min-h-0 flex flex-col md:grid md:grid-cols-12 overflow-hidden">
                <div className="shrink-0 md:col-span-6 md:h-full md:overflow-y-auto">
                  <PassengerPanel
                    passenger={currentPassenger}
                    currentFloor={state.currentFloor}
                  />
                </div>
                <div className="flex-1 min-h-[84px] md:min-h-0 md:col-span-6 md:h-full overflow-hidden flex flex-col">
                  <InvestigationLog
                    logs={state.investigationLog}
                    textSize={state.settings.textSize}
                  />
                </div>
              </div>

              {/* BOTTOM ACTION DOCK */}
              <ActionPanel
                state={state}
                currentPassenger={currentPassenger}
                selectedFloor={selectedFloor}
                onSelectFloor={setSelectedFloor}
                onInspect={handleInspect}
                onQuestion={handleQuestion}
                onAdmit={handleAdmit}
                onReject={handleReject}
                onTravel={handleTravel}
                onEmergency={handleEmergency}
                onRingSoulBell={handleRingSoulBell}
                onActivateB1Generator={handleActivateB1Generator}
              />
            </div>
          </div>
        )}

        {/* Lore Archive & Shop Overlay */}
        {showArchive && (
          <CollectionScreen
            collection={collection}
            onClose={() => setShowArchive(false)}
            onPurchasePack={purchasePack}
            onResetCollection={resetCollection}
          />
        )}

        {/* In-Game Emergency Event Modal */}
        {state.currentEvent && (
          <EventModal
            event={state.currentEvent}
            currentEnergy={state.energy}
            onSelectChoice={handleEventChoice}
          />
        )}

        {/* Game Over / Victory Run Summary Modal */}
        {isGameOver && !showArchive && (
          <GameOverScreen
            state={state}
            collection={collection}
            lastRunPayout={lastRunPayout}
            onRestart={() => startNewGame()}
            onReplaySeed={replaySameSeed}
            onOpenArchive={() => setShowArchive(true)}
            onMainMenu={returnToMainMenu}
          />
        )}

        {/* Settings Modal */}
        {showSettings && (
          <SettingsPanel
            settings={state.settings}
            onUpdateSettings={updateSettings}
            onClose={() => setShowSettings(false)}
          />
        )}

        {/* Credits Modal */}
        {showCredits && (
          <CreditsModal onClose={() => setShowCredits(false)} />
        )}
      </main>
    </div>
  );
}
