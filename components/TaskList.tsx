import React from 'react';
import { Task, Status } from '../types';

interface TaskListProps {
  tasks: Task[];
}

const statusClasses: { [key in Status]: { bg: string; text: string; } } = {
    [Status.Idle]: { bg: 'bg-slate-700', text: 'text-slate-300' },
    [Status.InProgress]: { bg: 'bg-cyan-500', text: 'text-white' },
    [Status.Completed]: { bg: 'bg-green-500', text: 'text-white' },
    [Status.Error]: { bg: 'bg-red-500', text: 'text-white' },
    [Status.Pending]: { bg: 'bg-yellow-600', text: 'text-white' },
    [Status.AwaitingApproval]: { bg: 'bg-purple-500', text: 'text-white' },
  };

const TaskList: React.FC<TaskListProps> = ({ tasks }) => {
  if (tasks.length === 0) {
    return <p className="text-sm text-slate-500 text-center mt-4">No tasks generated yet.</p>;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => {
        const dependencyStatuses = task.dependencies.map(depId => {
            const depTask = tasks.find(t => t.id === depId);
            return {
              id: depId,
              status: depTask ? depTask.status : Status.Pending,
            };
        });

        const hasUnmetDependencies = dependencyStatuses.some(dep => dep.status !== Status.Completed);
        const taskCardClasses = `bg-slate-900/70 p-3 rounded-md border transition-colors duration-300 ${hasUnmetDependencies && task.status === Status.Pending ? 'border-yellow-600/50' : 'border-slate-700/50'}`;

        return (
            <div key={task.id} className={taskCardClasses}>
                <div className="flex justify-between items-center">
                    <span className="font-mono text-xs text-cyan-400">{task.id}</span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${statusClasses[task.status].bg} ${statusClasses[task.status].text}`}>
                    {task.status.replace('_', ' ')}
                    </span>
                </div>
                <p className="text-sm text-slate-300 mt-1">{task.description}</p>
                {task.dependencies.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-700/50">
                        <h4 className="text-xs font-semibold text-slate-400 mb-1">Dependencies:</h4>
                        <div className="flex flex-wrap gap-2">
                            {dependencyStatuses.map(dep => {
                                const isCompleted = dep.status === Status.Completed;
                                const depTagClasses = `font-mono text-xs px-2 py-0.5 rounded-full ${isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`;
                                return (
                                    <span key={dep.id} className={depTagClasses} title={isCompleted ? 'Completed' : 'Blocking'}>
                                        {dep.id}
                                    </span>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        );
      })}
    </div>
  );
};

export default TaskList;