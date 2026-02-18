'use client'

import { useState, useEffect, useRef } from 'react'
import { Task, TaskFormData } from '@/types/task'
import { taskStorage } from '@/lib/taskStorage'
import TaskForm from '@/components/TaskForm'
import TaskList from '@/components/TaskList'

interface Notification {
  id: string
  type: 'success' | 'error'
  message: string
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [displayCount, setDisplayCount] = useState(10)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const taskListRef = useRef<HTMLDivElement>(null)

  // Load tasks from localStorage on mount
  useEffect(() => {
    setTasks(taskStorage.getTasks())
    setIsLoading(false)
  }, [])

  // Handle scroll for back to top button and lazy loading
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true)
      } else {
        setShowBackToTop(false)
      }

      // Check if user scrolled to bottom
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight
      const scrollPercentage = (scrollTop + winHeight) / docHeight

      // Load more when user is 80% down the page
      if (scrollPercentage > 0.8 && !isLoadingMore && displayCount < tasks.length) {
        setIsLoadingMore(true)
        setTimeout(() => {
          setDisplayCount(prev => prev + 10)
          setIsLoadingMore(false)
        }, 500)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [displayCount, tasks.length, isLoadingMore])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToTaskList = () => {
    setTimeout(() => {
      taskListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const showNotification = (type: 'success' | 'error', message: string) => {
    const id = Date.now().toString()
    const notification: Notification = { id, type, message }
    setNotifications(prev => [...prev, notification])

    // Auto-remove notification after 3 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 3000)
  }

  const handleCreateTask = (formData: TaskFormData & { status?: Task['status'] }) => {
    try {
      const newTask = taskStorage.addTask(formData)
      setTasks([newTask, ...tasks])
      setEditingTask(null)
      showNotification('success', '✓ Task created successfully!')
      scrollToTaskList()
    } catch (error) {
      showNotification('error', '✗ Failed to create task')
    }
  }

  const handleUpdateTask = (formData: TaskFormData & { status?: Task['status'] }) => {
    if (!editingTask) return
    try {
      const updated = taskStorage.updateTask(editingTask.id, formData)
      if (updated) {
        setTasks(tasks.map(t => (t.id === editingTask.id ? updated : t)))
        setEditingTask(null)
        showNotification('success', '✓ Task updated successfully!')
        scrollToTaskList()
      }
    } catch (error) {
      showNotification('error', '✗ Failed to update task')
    }
  }

  const handleStatusChange = (id: string, status: Task['status']) => {
    try {
      const updated = taskStorage.updateTask(id, { status })
      if (updated) {
        setTasks(tasks.map(t => (t.id === id ? updated : t)))
        showNotification('success', `✓ Task marked as ${status.replace('-', ' ')}`)
      }
    } catch (error) {
      showNotification('error', '✗ Failed to update task status')
    }
  }

  const handleDeleteTask = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        taskStorage.deleteTask(id)
        setTasks(tasks.filter(t => t.id !== id))
        showNotification('success', '✓ Task deleted successfully!')
      } catch (error) {
        showNotification('error', '✗ Failed to delete task')
      }
    }
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancel = () => {
    setEditingTask(null)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading tasks...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`px-6 py-3 rounded-lg shadow-lg font-medium animate-slide-in ${
              notification.type === 'success'
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {notification.message}
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Task Manager</h1>
          <p className="text-gray-600">Stay organized and track your tasks efficiently</p>
        </div>

        {/* Form */}
        <TaskForm
          initialTask={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCancel}
        />

        {/* Task List */}
        <div ref={taskListRef}>
          <TaskList
            tasks={tasks.slice(0, displayCount)}
            totalTasks={tasks.length}
            displayCount={displayCount}
            isLoadingMore={isLoadingMore}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteTask}
            onEdit={handleEdit}
          />
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110 z-40"
          title="Back to top"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
        </button>
      )}
    </main>
  )
}
