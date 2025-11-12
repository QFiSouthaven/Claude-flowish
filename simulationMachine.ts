// This file is framework-agnostic. It could be run in Node.js, a Web Worker, or any JavaScript environment.
import { AGENTS, INITIAL_TASKS, RETROSPECTIVE_TASKS, EVOLUTION_TASKS, SIMULATION_MAPPING } from './constants';
import { Agent, Task, Status } from './types';

// Defines task-specific roles to be assigned to agents during the simulation.
const TASK_SPECIFIC_ROLES: { [key: string]: string } = {
    'T-101': 'Data Modeler',
    'T-102': 'Backend Developer',
    'T-103': 'UI Designer',
    'T-104': 'Frontend Developer',
    'T-105': 'Full-Stack Integrator',
    'T-106': 'DevOps Engineer',
    'T-107': 'Release Manager',
    'R-201': 'Knowledge Synthesizer',
    'R-202': 'Performance Analyst',
    'R-203': 'Evolution Architect',
    'E-301': 'Iteration Planner',
    'E-302': 'Data Modeler',
    'E-303': 'Backend Developer',
    'E-304': 'UI/UX Designer',
    'E-305': 'Full-Stack Integrator',
};

// Defines the shape of our machine's state, separating the finite state value from the extended state (context).
type SimulationState = {
  value: 'idle' | 'starting' | 'decomposing' | 'running' | 'awaiting_approval' | 'retrospective' | 'evolution_planning' | 'finished' | 'stopped';
  context: {
    agents: Agent[];
    tasks: Task[];
    simulationMessage: string;
    currentPhase: string;
  };
};

// Defines all possible events that can cause a state transition.
type SimulationEvent = 
  | { type: 'START' }
  | { type: 'STOP' }
  | { type: 'TIMER_TICK' }
  | { type: 'APPROVE' }
  | { type: 'REJECT' };

type Listener = (state: SimulationState) => void;

// Factory function to create and return a new instance of the simulation machine.
export function createSimulationMachine() {
  let state: SimulationState = {
    value: 'idle',
    context: {
      agents: AGENTS.map(a => ({ ...a })), // Deep clone
      tasks: [],
      simulationMessage: "Ready to begin. The 'Product Manager' is awaiting your high-level goal.",
      currentPhase: "Idle",
    },
  };

  // The subscription system (Observer pattern) to notify the UI of state changes.
  const listeners = new Set<Listener>();
  let simulationInterval: number | null = null;

  const emit = () => {
    listeners.forEach(listener => listener(state));
  };

  // The core of the FSM. This function determines the next state based on the current state and the received event.
  const transition = (event: SimulationEvent) => {
    switch (state.value) {
      case 'idle':
        if (event.type === 'START') {
          state.value = 'starting';
          state.context.currentPhase = 'Phase 1: Goal Decomposition'
          state.context.simulationMessage = "Goal received. 'Product Manager' is defining requirements and creating a feature map.";
          
          setTimeout(() => {
              state.context.agents = state.context.agents.map(a => a.id === 'product_manager' ? { ...a, status: Status.InProgress } : a);
              state.value = 'decomposing';
              emit();
          }, 500);

          setTimeout(() => {
              state.context.agents = state.context.agents.map(a => {
                  if (a.id === 'product_manager') return { ...a, status: Status.Completed };
                  if (a.id === 'tech_lead') return { ...a, status: Status.InProgress };
                  return a;
              });
              state.context.simulationMessage = "Requirements defined. 'Technical Lead' is creating the execution graph from the product map.";
              emit();
          }, 2000);

          setTimeout(() => {
              state.context.tasks = INITIAL_TASKS.map(t => ({...t, status: Status.Pending})); // Deep clone
              state.context.simulationMessage = `'Technical Lead' has finalized the execution graph. Handing off to Execution Core.`;
              state.context.agents = state.context.agents.map(a => {
                if (a.id === 'product_manager') return { ...a, status: Status.Idle };
                if (a.id === 'tech_lead') return { ...a, status: Status.Completed };
                return a;
              });
              state.value = 'running';
              state.context.currentPhase = 'Phase 2: Parallel Execution';
              simulationInterval = window.setInterval(() => transition({ type: 'TIMER_TICK' }), 2000);
              emit();

              setTimeout(() => {
                state.context.agents = state.context.agents.map(a => (a.id === 'tech_lead') ? { ...a, status: Status.Idle } : a);
                emit();
              }, 1500);

          }, 4000);
        }
        break;

      case 'running':
      case 'retrospective':
      case 'evolution_planning':
        if (event.type === 'TIMER_TICK') {
          runSimulationStep();
        } else if (event.type === 'STOP') {
          stopSimulation("Simulation stopped by user.");
        }
        break;
      
      case 'awaiting_approval':
        if (event.type === 'APPROVE') {
          const task = state.context.tasks.find(t => t.status === Status.AwaitingApproval);
          if (task) {
            task.status = Status.InProgress;
            const agent = state.context.agents.find(a => a.id === task.assignedAgentId);
            state.context.simulationMessage = `Approval received. '${agent?.name}' is now implementing the approved design.`;
            state.context.agents = state.context.agents.map(a => a.id === task.assignedAgentId ? {...a, status: Status.InProgress} : a);
          }
          state.value = 'running';
        } else if (event.type === 'REJECT') {
            stopSimulation("Revision requested. Design rejected. Simulation reset.");
        } else if (event.type === 'STOP') {
            stopSimulation("Simulation stopped by user.");
        }
        break;
      
      default:
        if (event.type === 'STOP') {
            stopSimulation("Simulation stopped by user.");
        }
        break;
    }
    emit();
  };

  const stopSimulation = (message: string) => {
    if (simulationInterval) clearInterval(simulationInterval);
    simulationInterval = null;
    state = {
      value: 'stopped',
      context: {
        agents: AGENTS.map(a => ({...a})),
        tasks: [],
        simulationMessage: message,
        currentPhase: 'Idle',
      },
    };
  };
  
  const runSimulationStep = () => {
    // 1. Mark in-progress tasks as completed and free up agents
    const completedTasksThisStep = state.context.tasks.filter(t => t.status === Status.InProgress);
    completedTasksThisStep.forEach(t => t.status = Status.Completed);

    state.context.agents.forEach(a => {
      if (a.status === Status.InProgress) {
        a.status = Status.Idle;
        const originalAgent = AGENTS.find(orig => orig.id === a.id);
        if (originalAgent) a.role = originalAgent.role;
      }
    });

    // 2. Check for phase transitions
    const allTasksCompleted = state.context.tasks.every(t => t.status === Status.Completed);
    if (allTasksCompleted) {
        if (state.value === 'running') {
            state.value = 'retrospective';
            state.context.currentPhase = 'Phase 3: Retrospective & Synthesis';
            state.context.simulationMessage = "Deployment successful! Entering retrospective phase to analyze results and synthesize learnings.";
            state.context.tasks.push(...RETROSPECTIVE_TASKS.map(t => ({...t})));
        } else if (state.value === 'retrospective') {
            state.value = 'evolution_planning';
            state.context.currentPhase = 'Phase 4: Evolution & Next Iteration';
            state.context.simulationMessage = "Retrospective complete. Planning next development iteration based on insights.";
            state.context.tasks.push(...EVOLUTION_TASKS.map(t => ({...t})));
        } else if (state.value === 'evolution_planning') {
            state.value = 'running'; // The Infinity Loop!
            state.context.currentPhase = 'Phase 2: Parallel Execution (Iteration 2)';
            state.context.simulationMessage = "New iteration planned. Executing new set of tasks to evolve the project.";
        }
    }

    // 3. Find and start new tasks
    const tasksToStart = state.context.tasks.filter(task =>
        task.status === Status.Pending &&
        task.dependencies.every(depId => state.context.tasks.find(t => t.id === depId)?.status === Status.Completed)
    );

    let messageParts: string[] = [];
    let modalTriggered = false;

    tasksToStart.forEach(task => {
        const agentId = SIMULATION_MAPPING[task.id];
        const agent = state.context.agents.find(a => a.id === agentId);
        const newRole = TASK_SPECIFIC_ROLES[task.id];

        if (task.id === 'T-103' && !task.dependencies.every(d => state.context.tasks.find(t=>t.id===d)?.status === Status.Completed)) {
             // Special handling for the modal trigger to ensure it's the first time
            state.value = 'awaiting_approval';
            task.status = Status.AwaitingApproval;
            state.context.simulationMessage = `Human-in-the-Loop: '${agent?.name}' requires your sign-off on the UI mockup.`;
            modalTriggered = true;
        } else {
            task.status = Status.InProgress;
            messageParts.push(`'${agent?.name}' starting task ${task.id}.`);
        }
        task.assignedAgentId = agentId;
        state.context.agents.forEach(a => {
            if (a.id === agentId) {
                a.status = task.status;
                if (newRole) a.role = newRole;
            }
        });
    });

    if (modalTriggered) return;

    if (messageParts.length > 0) {
        state.context.simulationMessage = messageParts.join(' ');
    } else if (completedTasksThisStep.length > 0) {
        state.context.simulationMessage = `Tasks completed. Results published to the State Bus. Awaiting next actions.`;
    } else if (!allTasksCompleted) {
        state.context.simulationMessage = `Execution Core is idle, awaiting dependency resolution.`;
    }
  };

  return {
    get state() { return state; },
    transition,
    subscribe: (listener: Listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

export type SimulationMachine = ReturnType<typeof createSimulationMachine>;
