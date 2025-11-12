
import { Agent, Pillar, Task, Status } from './types';
import { OrchestrationIcon, ExecutionIcon, StateBusIcon, ResilienceIcon } from './components/icons';

export const PILLARS: Pillar[] = [
  {
    id: 'p1',
    title: 'Orchestration Engine',
    description: 'The central cognitive hub that transforms high-level goals into a dynamic execution graph of dependent tasks.',
    icon: OrchestrationIcon,
  },
  {
    id: 'p2',
    title: 'Parallel Execution Core',
    description: 'High-throughput engine enabling concurrent operation of multiple agents in isolated runtime environments.',
    icon: ExecutionIcon,
  },
  {
    id: 'p3',
    title: 'Shared State & Context Bus',
    description: 'A version-controlled, centralized repository serving as the team\'s shared memory and single source of truth.',
    icon: StateBusIcon,
  },
  {
    id: 'p4',
    title: 'Resilience & Monitoring Layer',
    description: 'A system-wide "immune system" providing robust error handling, intelligent retry logic, and performance monitoring.',
    icon: ResilienceIcon,
  },
];

export const AGENTS: Agent[] = [
  // Tier 1
  {
    id: 'product_manager',
    name: 'Product Manager',
    tier: 1,
    role: 'Vision & Strategy',
    responsibilities: ['Defines product vision', 'Gathers user requirements', 'Creates high-level feature map', 'Prioritizes work for the team'],
    qaAssistant: { name: 'Market Analyst', description: 'Validates feature ideas against market trends and user data.' },
    status: Status.Idle
  },
  {
    id: 'cto',
    name: 'Chief Technology Officer',
    tier: 1,
    role: 'Technical Visionary',
    responsibilities: ['Sets long-term technical strategy', 'Evaluates new technologies', 'Ensures architectural integrity', 'Mentors senior engineers'],
    qaAssistant: { name: 'Feasibility Bot', description: 'Runs simulations to assess the viability of new tech stacks and architectural patterns.' },
    status: Status.Idle
  },
  // Tier 2
  {
    id: 'architect',
    name: 'Architect',
    tier: 2,
    role: 'System Designer',
    responsibilities: ['Designs scalable and robust system architecture', 'Defines microservices and their interactions', 'Creates data flow diagrams'],
    qaAssistant: { name: 'Pattern Checker', description: 'Ensures architectural designs adhere to established best practices and design patterns.' },
    status: Status.Idle
  },
  {
    id: 'tech_lead',
    name: 'Technical Lead',
    tier: 2,
    role: 'Team Coordinator',
    responsibilities: ['Breaks down architectural plans into tasks', 'Assigns tasks to developers', 'Conducts code reviews', 'Manages team workflow'],
    qaAssistant: { name: 'Dependency Grapher', description: 'Visualizes task dependencies to identify potential bottlenecks and critical paths.' },
    status: Status.Idle
  },
  // Tier 3
  {
    id: 'artificer',
    name: 'Artificer',
    tier: 3,
    role: 'Core Logic Crafter',
    responsibilities: ['Implements core business logic', 'Writes backend services and APIs', 'Develops frontend components', 'Integrates various services'],
    qaAssistant: { name: 'Unit Test Forge', description: 'Generates comprehensive unit and integration tests for all created logic.' },
    status: Status.Idle
  },
  {
    id: 'artist',
    name: 'Artist',
    tier: 3,
    role: 'UX & Visual Designer',
    responsibilities: ['Creates UI mockups and prototypes', 'Develops a consistent design system', 'Writes CSS and implements animations'],
    qaAssistant: { name: 'A11y Inspector', description: 'Audits designs and implementations for accessibility compliance (WCAG).' },
    status: Status.Idle
  },
  // Tier 4
  {
    id: 'librarian',
    name: 'Librarian',
    tier: 4,
    role: 'Knowledge & Data Manager',
    responsibilities: ['Designs database schemas', 'Manages data migrations', 'Maintains API documentation', 'Organizes shared knowledge bases'],
    qaAssistant: { name: 'Schema Linter', description: 'Validates database schemas for consistency, performance, and best practices.' },
    status: Status.Idle
  },
  {
    id: 'quartermaster',
    name: 'Quartermaster',
    tier: 4,
    role: 'Infrastructure & Tooling',
    responsibilities: ['Manages cloud infrastructure (IaC)', 'Configures CI/CD pipelines', 'Maintains development tools', 'Monitors system health'],
    qaAssistant: { name: 'Pipeline Guardian', description: 'Monitors CI/CD pipelines for failures and performance degradation.' },
    status: Status.Idle
  },
];


export const INITIAL_TASKS: Task[] = [
    { id: 'T-101', description: 'Design database schema for posts and users', assignedAgentId: null, status: Status.Pending, dependencies: [] },
    { id: 'T-102', description: 'Develop API endpoints for CRUD operations on posts', assignedAgentId: null, status: Status.Pending, dependencies: ['T-101'] },
    { id: 'T-103', description: 'Create UI mockups for the blog homepage', assignedAgentId: null, status: Status.Pending, dependencies: [] },
    { id: 'T-104', description: 'Develop React components for displaying posts', assignedAgentId: null, status: Status.Pending, dependencies: ['T-103'] },
    { id: 'T-105', description: 'Integrate frontend with backend API', assignedAgentId: null, status: Status.Pending, dependencies: ['T-102', 'T-104'] },
    { id: 'T-106', description: 'Set up CI/CD pipeline for automated deployment', assignedAgentId: null, status: Status.Pending, dependencies: ['T-105'] },
    { id: 'T-107', description: 'Deploy application to staging environment', assignedAgentId: null, status: Status.Pending, dependencies: ['T-106'] },
];

export const RETROSPECTIVE_TASKS: Task[] = [
    { id: 'R-201', description: 'Synthesize project learnings into knowledge base', assignedAgentId: null, status: Status.Pending, dependencies: ['T-107'] },
    { id: 'R-202', description: 'Analyze deployment metrics for performance bottlenecks', assignedAgentId: null, status: Status.Pending, dependencies: ['T-107'] },
    { id: 'R-203', description: 'Propose architectural refinements based on analysis', assignedAgentId: null, status: Status.Pending, dependencies: ['R-201', 'R-202'] },
];

export const EVOLUTION_TASKS: Task[] = [
    { id: 'E-301', description: 'Define user stories for next iteration (e.g., user comments)', assignedAgentId: null, status: Status.Pending, dependencies: ['R-203'] },
    { id: 'E-302', description: 'Design new DB schema for comments', assignedAgentId: null, status: Status.Pending, dependencies: ['E-301'] },
    { id: 'E-303', description: 'Develop API endpoints for comments', assignedAgentId: null, status: Status.Pending, dependencies: ['E-302'] },
    { id: 'E-304', description: 'Create UI for comment section', assignedAgentId: null, status: Status.Pending, dependencies: ['E-301'] },
    { id: 'E-305', description: 'Integrate comment section UI with API', assignedAgentId: null, status: Status.Pending, dependencies: ['E-303', 'E-304'] },
];


export const SIMULATION_MAPPING: { [key: string]: string } = {
    // Initial Tasks
    'T-101': 'librarian',
    'T-102': 'artificer',
    'T-103': 'artist',
    'T-104': 'artificer',
    'T-105': 'artificer',
    'T-106': 'quartermaster',
    'T-107': 'quartermaster',
    // Retrospective Tasks
    'R-201': 'librarian',
    'R-202': 'cto',
    'R-203': 'architect',
    // Evolution Tasks
    'E-301': 'product_manager',
    'E-302': 'librarian',
    'E-303': 'artificer',
    'E-304': 'artist',
    'E-305': 'artificer',
};
