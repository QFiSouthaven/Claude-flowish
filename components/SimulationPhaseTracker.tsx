
import React from 'react';

interface SimulationPhaseTrackerProps {
  currentPhase: string;
}

const PHASES = [
  "Idle",
  "Phase 1: Goal Decomposition",
  "Phase 2: Parallel Execution",
  "Phase 3: Retrospective & Synthesis",
  "Phase 4: Evolution & Next Iteration",
];

const SimulationPhaseTracker: React.FC<SimulationPhaseTrackerProps> = ({ currentPhase }) => {
  const currentPhaseIndex = PHASES.findIndex(p => currentPhase.startsWith(p.split(':')[0]));

  return (
    <div className="flex justify-center mb-4">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-3 w-full max-w-4xl">
        <div className="flex items-center justify-between">
          {PHASES.map((phase, index) => {
            if (phase === "Idle" && currentPhaseIndex > 0) return null;
            if (phase !== "Idle" && currentPhaseIndex === 0) return null;

            const isCompleted = index < currentPhaseIndex;
            const isActive = index === currentPhaseIndex;
            
            return (
              <React.Fragment key={phase}>
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                      ${isActive ? 'bg-cyan-500 border-cyan-400 shadow-lg shadow-cyan-500/30' : ''}
                      ${isCompleted ? 'bg-green-500 border-green-400' : ''}
                      ${!isActive && !isCompleted ? 'bg-slate-700 border-slate-600' : ''}
                    `}
                  >
                    {isCompleted ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <span className={`font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>{index > 0 ? index : '...'}</span>
                    )}
                  </div>
                  <p className={`text-xs mt-2 transition-colors duration-300 ${isActive ? 'text-cyan-300 font-semibold' : 'text-slate-400'}`}>
                    {phase.split(':')[1] ?? phase}
                  </p>
                </div>

                {index < PHASES.length - 1 && (!currentPhase.startsWith("Idle") || index > 0) && (
                   <div className={`flex-1 h-1 mx-4 rounded-full transition-colors duration-500 ${isCompleted ? 'bg-green-500' : 'bg-slate-700'}`}></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SimulationPhaseTracker;
