import { useState, useMemo } from 'react';
import type { Register, ScaleType } from './types';
import { Header } from './components/Header';
import { RegisterTabs } from './components/RegisterTabs';
import { ClarinetDiagram } from './components/ClarinetDiagram';
import { NoteSelector } from './components/NoteSelector';
import { FingeringInfo } from './components/FingeringInfo';
import { AlternativeToggle } from './components/AlternativeToggle';
import { useDarkMode } from './hooks/useDarkMode';
import { getNotesByRegister, getNoteByName } from './data/fingerings';
import { NavigationTabs, type ViewMode } from './components/NavigationTabs';
import { ScaleTypeSelector } from './components/ScaleTypeSelector';
import { ScaleList } from './components/ScaleList';
import { RegisterSelector } from './components/RegisterSelector';
import { TutorialView } from './components/TutorialView';
import { MetronomeView } from './components/MetronomeView';
import { QuizView } from './components/QuizView';
import { FingeringComparison } from './components/FingeringComparison';
import { TranspositionTool } from './components/TranspositionTool';
import { rootNotesByRegister, scaleTypes, getScaleByName, getScaleNotes } from './data/scales';
import { FIRST_NOTE, DEFAULT_SCALE_ROOT } from './data/notes';

function App() {
  const { isDark, toggleTheme, theme } = useDarkMode();
  const [activeView, setActiveView] = useState<ViewMode>('fingering');
  const [activeRegister, setActiveRegister] = useState<Register>('chalumeau');
  const [selectedNoteName, setSelectedNoteName] = useState(FIRST_NOTE);
  const [selectedAltIndex, setSelectedAltIndex] = useState(0);
  const [selectedScaleType, setSelectedScaleType] = useState<ScaleType>('major');
  const [selectedScaleRoot, setSelectedScaleRoot] = useState(DEFAULT_SCALE_ROOT);
  const [compareMode, setCompareMode] = useState(false);

  const notes = useMemo(() => getNotesByRegister(activeRegister), [activeRegister]);
  
  const currentNote = useMemo(() => {
    return getNoteByName(selectedNoteName) || notes[0];
  }, [selectedNoteName, notes]);

  const scaleRootNotes = rootNotesByRegister[activeRegister];
  
  const scaleNotes = useMemo(() => {
    const scale = getScaleByName(selectedScaleType);
    if (!scale) return [];
    const root = selectedScaleRoot || scaleRootNotes[0];
    return getScaleNotes(root, scale.intervals);
  }, [selectedScaleType, selectedScaleRoot, scaleRootNotes]);

  const handleRegisterChange = (register: Register) => {
    setActiveRegister(register);
    const registerNotes = getNotesByRegister(register);
    if (registerNotes.length > 0) {
      setSelectedNoteName(registerNotes[0].note);
    }
    setSelectedAltIndex(0);
  };

  const handleNoteSelect = (note: string) => {
    setSelectedNoteName(note);
    setSelectedAltIndex(0);
  };

  const allFingerings = useMemo(() => {
    if (!currentNote) return [];
    const fingerings = [{ name: 'Standard', keys: currentNote.keys }];
    if (currentNote.alternatives) {
      currentNote.alternatives.forEach((alt, idx) => {
        fingerings.push({ name: alt.name || `Alt ${idx + 1}`, keys: alt.keys });
      });
    }
    return fingerings;
  }, [currentNote]);

  const hasMultipleFingerings = allFingerings.length > 1;
  
  const pressedKeys = useMemo(() => {
    if (!currentNote || allFingerings.length === 0) return [];
    return allFingerings[selectedAltIndex]?.keys || currentNote.keys;
  }, [currentNote, allFingerings, selectedAltIndex]);

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark app-container">
      <Header isDark={isDark} onToggleTheme={toggleTheme} theme={theme} />
      
      <NavigationTabs activeView={activeView} onViewChange={setActiveView} />
      
      {activeView === 'fingering' && (
        <RegisterTabs 
          activeRegister={activeRegister} 
          onRegisterChange={handleRegisterChange} 
        />
      )}
      
      <main className="flex-1 p-3 pb-24">
        <div key={activeView} className="animate-fade-in-up">
          {activeView === 'fingering' ? (
            compareMode ? (
              <div className="max-w-4xl mx-auto">
                <FingeringComparison onClose={() => setCompareMode(false)} />
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row gap-4 max-w-4xl mx-auto">
                <div className="flex-shrink-0 flex items-start justify-center lg:justify-end">
                  <div className="card p-4 animate-scale-in w-full max-w-[280px]">
                    <ClarinetDiagram pressedKeys={pressedKeys} />
                  </div>
                </div>
                
                <div className="flex-1 space-y-3 min-w-0">
                  <div className="card p-3 animate-scale-in" style={{ animationDelay: '50ms' }}>
                    <NoteSelector 
                      notes={notes} 
                      selectedNote={selectedNoteName}
                      onNoteSelect={handleNoteSelect}
                    />
                  </div>
                  
                  {currentNote && (
                    <div className="card p-3 animate-scale-in" style={{ animationDelay: '100ms' }}>
                      <div className="flex items-center justify-between mb-2">
                        <FingeringInfo note={currentNote} />
                        <button
                          onClick={() => setCompareMode(true)}
                          className="btn-secondary text-[10px] py-1.5 px-2.5 flex items-center gap-1 ml-2"
                        >
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                          </svg>
                          Compare
                        </button>
                      </div>
                      
                      {hasMultipleFingerings && (
                        <div className="mt-3">
                          <AlternativeToggle
                            alternatives={allFingerings.map(f => f.name)}
                            selectedIndex={selectedAltIndex}
                            onSelect={setSelectedAltIndex}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )
          ) : activeView === 'scales' ? (
            <div className="max-w-4xl mx-auto space-y-3">
              <div className="card p-3 animate-scale-in">
                <RegisterSelector
                  activeRegister={activeRegister}
                  onRegisterChange={handleRegisterChange}
                />
              </div>
              
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-shrink-0 flex items-start justify-center lg:justify-end">
                  <div className="card p-4 animate-scale-in" style={{ animationDelay: '50ms' }}>
                    <ClarinetDiagram pressedKeys={pressedKeys} />
                  </div>
                </div>
                
                <div className="flex-1 space-y-3 min-w-0">
                  <div className="card p-3 animate-scale-in" style={{ animationDelay: '100ms' }}>
                    <ScaleTypeSelector
                      selectedType={selectedScaleType}
                      onTypeChange={(type) => {
                        setSelectedScaleType(type);
                        setSelectedScaleRoot(scaleRootNotes[0]);
                        setSelectedNoteName(scaleRootNotes[0]);
                      }}
                      scaleTypes={scaleTypes}
                    />
                  </div>
                  
                  <div className="card p-3 animate-scale-in" style={{ animationDelay: '150ms' }}>
                    <ScaleList
                      rootNotes={scaleRootNotes}
                      selectedRoot={selectedScaleRoot}
                      onRootSelect={(root) => {
                        setSelectedScaleRoot(root);
                        const scale = getScaleByName(selectedScaleType);
                        const notes = getScaleNotes(root, scale?.intervals || []);
                        if (notes.length > 0) {
                          setSelectedNoteName(notes[0].note);
                        }
                      }}
                      scaleType={selectedScaleType}
                      scaleNotes={scaleNotes}
                      selectedNote={selectedNoteName}
                      onNoteSelect={setSelectedNoteName}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : activeView === 'tutorials' ? (
            <div className="animate-fade-in-up">
              <TutorialView />
            </div>
          ) : activeView === 'transpose' ? (
            <div className="animate-fade-in-up">
              <TranspositionTool />
            </div>
          ) : activeView === 'quiz' ? (
            <div className="animate-fade-in-up">
              <QuizView />
            </div>
          ) : (
            <div className="animate-fade-in-up">
              <MetronomeView />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;