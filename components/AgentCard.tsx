import React from 'react';
import { Agent, Status } from '../types';

interface AgentCardProps {
  agent: Agent;
}

const statusClasses: { [key in Status]: { bg: string; text: string; shadow: string } } = {
  [Status.Idle]: { bg: 'bg-slate-600/20', text: 'text-slate-400', shadow: '' },
  [Status.InProgress]: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', shadow: 'shadow-lg shadow-cyan-500/20 animate-pulse' },
  [Status.Completed]: { bg: 'bg-green-500/20', text: 'text-green-400', shadow: '' },
  [Status.Error]: { bg: 'bg-red-500/20', text: 'text-red-400', shadow: 'shadow-lg shadow-red-500/30' },
  [Status.Pending]: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', shadow: '' },
  [Status.AwaitingApproval]: { bg: 'bg-purple-500/20', text: 'text-purple-400', shadow: 'shadow-lg shadow-purple-500/20' },
};

const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const { bg, text, shadow } = statusClasses[agent.status];

  return (
    <div className={`group border border-slate-700/80 rounded-lg p-4 mb-4 transition-all duration-300 ease-in-out ${bg} ${shadow} overflow-hidden`}>
      {/* Always visible header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-slate-100">{agent.name}</h3>
          <p className="text-xs text-slate-400">{agent.role}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${bg.replace('/20', '/50')} ${text}`}>
          {agent.status.replace('_', ' ')}
        </span>
      </div>

      {/* Expandable content area */}
      <div className="transition-all duration-500 ease-in-out max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100 group-hover:mt-4 group-hover:pt-3 group-hover:border-t group-hover:border-slate-700">
        <div>
          <h4 className="text-sm font-semibold text-cyan-300 mb-2">Responsibilities</h4>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-400">
            {agent.responsibilities.map((resp, index) => (
              <li key={index}>{resp}</li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-cyan-300 mb-1">QA Assistant: {agent.qaAssistant.name}</h4>
          <p className="text-xs text-slate-400">{agent.qaAssistant.description}</p>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;