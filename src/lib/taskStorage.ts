import { Task, TaskFormData } from '@/types/task'

const STORAGE_KEY = 'tasks'

export const taskStorage = {
  getTasks: (): Task[] => {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  },

  saveTasks: (tasks: Task[]): void => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  },

  addTask: (formData: TaskFormData): Task => {
    const tasks = taskStorage.getTasks()
    const newTask: Task = {
      id: Date.now().toString(),
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    tasks.push(newTask)
    taskStorage.saveTasks(tasks)
    return newTask
  },

  updateTask: (id: string, updates: Partial<Task>): Task | null => {
    const tasks = taskStorage.getTasks()
    const index = tasks.findIndex(t => t.id === id)
    if (index === -1) return null

    tasks[index] = {
      ...tasks[index],
      ...updates,
      id: tasks[index].id,
      createdAt: tasks[index].createdAt,
      updatedAt: new Date().toISOString(),
    }
    taskStorage.saveTasks(tasks)
    return tasks[index]
  },

  deleteTask: (id: string): boolean => {
    const tasks = taskStorage.getTasks()
    const filtered = tasks.filter(t => t.id !== id)
    if (filtered.length === tasks.length) return false
    taskStorage.saveTasks(filtered)
    return true
  },

  getTaskById: (id: string): Task | null => {
    const tasks = taskStorage.getTasks()
    return tasks.find(t => t.id === id) || null
  },
}
