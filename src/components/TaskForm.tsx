'use client'

import { useState, useEffect } from 'react'
import { Task, TaskFormData } from '@/types/task'

interface TaskFormProps {
  initialTask?: Task | null
  onSubmit: (data: TaskFormData & { status?: Task['status'] }) => void
  onCancel: () => void
}

export default function TaskForm({ initialTask, onSubmit, onCancel }: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormData & { status?: Task['status'] }>({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
  })

  useEffect(() => {
    if (initialTask) {
      setFormData({
        title: initialTask.title,
        description: initialTask.description,
        priority: initialTask.priority,
        dueDate: initialTask.dueDate,
        status: initialTask.status,
      })
    }
  }, [initialTask])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      alert('Task title is required')
      return
    }
    onSubmit(formData)
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      status: 'pending',
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        {initialTask ? 'Edit Task' : 'Create New Task'}
      </h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Task Title *
          </label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter task title"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Enter task description"
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              id="priority"
              value={formData.priority}
              onChange={(e) =>
                setFormData({ ...formData, priority: e.target.value as TaskFormData['priority'] })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">
              Due Date
            </label>
            <input
              id="dueDate"
              type="date"
              value={formData.dueDate || ''}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value || undefined })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900"
            />
          </div>
        </div>

        {initialTask && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Status
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'pending' })}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  formData.status === 'pending'
                    ? 'bg-gray-300 text-gray-900'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                Pending
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'in-progress' })}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  formData.status === 'in-progress'
                    ? 'bg-blue-500 text-white'
                    : 'bg-blue-200 hover:bg-blue-300 text-blue-900'
                }`}
              >
                In Progress
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, status: 'completed' })}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  formData.status === 'completed'
                    ? 'bg-green-600 text-white'
                    : 'bg-green-200 hover:bg-green-300 text-green-900'
                }`}
              >
                Completed
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
        >
          {initialTask ? 'Update Task' : 'Create Task'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-900 font-medium rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
