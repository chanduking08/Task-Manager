'use client'

import { useState } from 'react'
import { Task } from '@/types/task'

interface TaskItemProps {
  task: Task
  onStatusChange: (id: string, status: Task['status']) => void
  onDelete: (id: string) => void
  onEdit: (task: Task) => void
}

const statusColors = {
  pending: 'bg-gray-100 text-gray-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
}

const priorityColors = {
  low: 'text-gray-500',
  medium: 'text-yellow-600',
  high: 'text-red-600',
}

export default function TaskItem({
  task,
  onStatusChange,
  onDelete,
  onEdit,
}: TaskItemProps) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow p-4 mb-3">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3
              className={`text-lg font-semibold ${
                task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-900'
              }`}
            >
              {task.title}
            </h3>
          </div>
          
          <div className="flex items-center gap-2 mb-3 ml-8">
            <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusColors[task.status]}`}>
              {task.status.replace('-', ' ')}
            </span>
            <span className={`text-xs font-medium ${priorityColors[task.priority]}`}>
              {task.priority.toUpperCase()}
            </span>
            {task.dueDate && (
              <span className="text-xs text-gray-500">
                Due: {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>

          {showDetails && (
            <div className="ml-8 mt-3 p-3 bg-gray-50 rounded border border-gray-200">
              <p className="text-gray-700 text-sm mb-2">{task.description}</p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>Created: {new Date(task.createdAt).toLocaleString()}</p>
                <p>Updated: {new Date(task.updatedAt).toLocaleString()}</p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="px-2 py-1 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 rounded"
          >
            {showDetails ? 'Hide' : 'Details'}
          </button>
          <button
            onClick={() => onEdit(task)}
            className="px-2 py-1 text-xs bg-blue-500 hover:bg-blue-600 text-white rounded"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="px-2 py-1 text-xs bg-red-500 hover:bg-red-600 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
