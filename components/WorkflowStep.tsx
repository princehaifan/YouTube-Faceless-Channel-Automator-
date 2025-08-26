
import React, { useState, useEffect } from 'react';
import { Task, KanbanStatus, KANBAN_STATUSES } from '../types';

interface WorkflowStepProps {
  initialTasks: Task[];
  onBack: () => void;
}

const statusColors: Record<KanbanStatus, string> = {
    Idea: 'bg-purple-500',
    Scripting: 'bg-blue-500',
    Voiceover: 'bg-cyan-500',
    Editing: 'bg-orange-500',
    Done: 'bg-green-500',
};

// Defined within the component to use state, but not re-defined on every render unless props change.
// For a simple case like this, it's okay. In a larger app, you'd move this out.
const KanbanCard: React.FC<{ task: Task; onDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void; }> = ({ task, onDragStart }) => (
    <div
        draggable
        onDragStart={(e) => onDragStart(e, task.id)}
        className="bg-gray-700 p-4 rounded-lg shadow-md cursor-grab active:cursor-grabbing border-l-4 border-gray-500"
    >
        <p className="text-gray-200">{task.title}</p>
    </div>
);


const WorkflowStep: React.FC<WorkflowStepProps> = ({ initialTasks, onBack }) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  useEffect(() => {
    setTasks(initialTasks);
  }, [initialTasks]);

  const onDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    e.dataTransfer.effectAllowed = 'move';
    setDraggedTaskId(taskId);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const onDrop = (status: KanbanStatus) => {
    if (!draggedTaskId) return;

    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === draggedTaskId ? { ...task, status } : task
      )
    );
    setDraggedTaskId(null);
  };
  
  if (tasks.length === 0) {
      return (
          <div className="text-center py-10">
              <h2 className="text-2xl font-semibold text-white">No Video Ideas Found</h2>
              <p className="text-gray-400 mt-2">Go back to the ideation step to generate some video ideas first.</p>
              <button
                onClick={onBack}
                className="mt-6 px-6 py-2 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-colors"
              >
                Go Back
              </button>
          </div>
      );
  }

  return (
    <div className="space-y-8">
       <div>
        <h2 className="text-2xl font-semibold text-white">Step 3: Production Workflow</h2>
        <p className="text-gray-400 mt-2">Drag and drop your video ideas through the production pipeline.</p>
      </div>
      <div className="w-full overflow-x-auto pb-4">
        <div className="flex space-x-4 min-w-max">
            {KANBAN_STATUSES.map(status => (
                <div
                    key={status}
                    onDragOver={onDragOver}
                    onDrop={() => onDrop(status)}
                    className="w-72 bg-gray-800 rounded-lg p-3 flex-shrink-0"
                >
                    <div className="flex items-center mb-4">
                        <span className={`w-3 h-3 rounded-full mr-2 ${statusColors[status]}`}></span>
                        <h3 className="font-semibold text-lg text-white">{status}</h3>
                        <span className="ml-auto text-sm font-bold bg-gray-700 text-gray-300 rounded-full px-2 py-0.5">
                            {tasks.filter(t => t.status === status).length}
                        </span>
                    </div>
                    <div className="space-y-3 h-full">
                        {tasks
                        .filter(task => task.status === status)
                        .map(task => (
                            <KanbanCard key={task.id} task={task} onDragStart={onDragStart} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default WorkflowStep;
