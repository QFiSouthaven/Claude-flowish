// Import React to provide the 'React' namespace for types like React.ComponentType.
import React from 'react';

export enum Status {
  Idle = 'idle',
  InProgress = 'in_progress',
  Completed = 'completed',
  Error = 'error',
  Pending = 'pending',
  AwaitingApproval = 'awaiting_approval',
}

export interface QAAssistant {
  name: string;
  description: string;
}

export interface Agent {
  id: string;
  name: string;
  tier: number;
  role: string;
  responsibilities: string[];
  qaAssistant: QAAssistant;
  status: Status;
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface Task {
  id: string;
  description: string;
  assignedAgentId: string | null;
  status: Status;
  dependencies: string[];
}