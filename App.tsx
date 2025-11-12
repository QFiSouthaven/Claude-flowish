
import React, { useRef, useSyncExternalStore } from 'react';
import { PILLARS } from './constants';
import Pillar from './components/Pillar';
import AgentCard from './components/AgentCard';
import TaskList from './components/TaskList';
import HumanInteractionModal from './components/HumanInteractionModal';
import { ChevronDoubleRightIcon } from './components/icons';
import { createSimulationMachine, SimulationMachine } from './simulationMachine';
import SimulationPhaseTracker from './components/SimulationPhaseTracker';

// Custom hook to subscribe to the external, non-React state source (our machine).
function useSimulationMachine(machine: SimulationMachine) {
    return useSyncExternalStore(machine.subscribe, () => machine.state);
}

const App: React.FC = () => {
  const machineRef = useRef<SimulationMachine>(createSimulationMachine());
  const { value: status, context } = useSimulationMachine(machineRef.current);
  
  const isSimulating = status !== 'idle' && status !== 'stopped' && status !== 'finished';
  const canStart = status === 'idle' || status === 'stopped' || status === 'finished';

  const handleStartStop = () => {
    if (canStart) {
      machineRef.current = createSimulationMachine();
      machineRef.current.transition({ type: 'START' });
    } else {
      machineRef.current.transition({ type: 'STOP' });
    }
  };
  
  return (
    <div className="bg-slate-900 min-h-screen text-slate-200 font-sans p-4 lg:p-6 flex flex-col">
      <header className="text-center mb-4">
        <h1 className="text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          Claude-Flow Agentic Framework
        </h1>
        <p className="text-slate-400 mt-2 max-w-3xl mx-auto">
          A visual simulation of a self-improving, autonomous software development team.
        </p>
      </header>
      
      <div className="flex justify-center mb-4">
        <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-lg p-3 flex items-center space-x-4 max-w-4xl w-full">
            <div className={`bg-cyan-500/80 rounded-full p-2 ${isSimulating ? 'animate-pulse' : ''}`}>
                <ChevronDoubleRightIcon className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm text-slate-300 flex-grow">{context.simulationMessage}</p>
            <button 
              onClick={handleStartStop} 
              className={`${isSimulating ? 'bg-red-600 hover:bg-red-500' : 'bg-cyan-600 hover:bg-cyan-500'} text-white font-bold py-2 px-4 rounded-full transition-colors whitespace-nowrap`}
            >
              {isSimulating ? 'Stop Simulation' : 'Start Simulation'}
            </button>
        </div>
      </div>
      
      <SimulationPhaseTracker currentPhase={context.currentPhase} />

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 flex-grow mt-4">
        <Pillar pillar={PILLARS[0]}>
          <div className="space-y-4">
            {context.agents.filter(a => a.tier === 1).map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </Pillar>
        <Pillar pillar={PILLARS[1]}>
          <div className="space-y-4">
            {context.agents.filter(a => a.tier >= 2 && a.tier <= 3).map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </Pillar>
        <Pillar pillar={PILLARS[2]}>
          <TaskList tasks={context.tasks} />
        </Pillar>
        <Pillar pillar={PILLARS[3]}>
          <div className="space-y-4">
            {context.agents.filter(a => a.tier === 4).map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </Pillar>
      </main>
      
      <HumanInteractionModal 
        isOpen={status === 'awaiting_approval'} 
        onApprove={() => machineRef.current.transition({ type: 'APPROVE' })} 
        onReject={() => machineRef.current.transition({ type: 'REJECT' })} 
      />
    </div>
  );
};

export default App;
