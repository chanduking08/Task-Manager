'use client'

import { useState } from 'react'
import { Task } from '@/types/task'
import TaskItem from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  totalTasks: number
  displayCount: number
  isLoadingMore: boolean
  onStatusChange: (id: string, status: Task['status']) => void
  onDelete: (id: string) => void
  onEdit: (task: Task) => void
}

export default function TaskList({
  tasks,
  totalTasks,
  displayCount,
  isLoadingMore,
  onStatusChange,
  onDelete,
  onEdit,
}: TaskListProps) {
  const [filter, setFilter] = useState<'all' | Task['status']>('all')
  const [sortBy, setSortBy] = useState<'date' | 'priority'>('date')

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter)

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    } else {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }
  })

  const stats = {
    total: totalTasks,
    pending: totalTasks > 0 ? tasks.filter(t => t.status === 'pending').length : 0,
    inProgress: totalTasks > 0 ? tasks.filter(t => t.status === 'in-progress').length : 0,
    completed: totalTasks > 0 ? tasks.filter(t => t.status === 'completed').length : 0,
  }

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Tasks</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
          <div className="text-sm text-gray-600">In Progress</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
          <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'pending'
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter('in-progress')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'in-progress'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            In Progress
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'completed'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            Completed
          </button>
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'date' | 'priority')}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 font-medium ml-auto"
        >
          <option value="date">Sort by Date</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>

      {/* Task List */}
      {sortedTasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {tasks.length === 0 ? 'No tasks yet. Create one to get started!' : 'No tasks match your filter.'}
          </p>
        </div>
      ) : (
        <div>
          {sortedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onStatusChange={onStatusChange}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}

          {/* Loading Indicator - Show when loading more items */}
          {isLoadingMore && (
            <div className="flex justify-center items-center py-8">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <span className="ml-2 text-gray-600 font-medium">Loading more tasks...</span>
              </div>
            </div>
          )}

          {/* Show count info */}
          {displayCount < totalTasks && !isLoadingMore && (
            <div className="text-center py-4 text-sm text-gray-600">
              Showing {displayCount} of {totalTasks} tasks • Scroll down to load more
            </div>
          )}
        </div>
      )}
    </div>
  )
}
