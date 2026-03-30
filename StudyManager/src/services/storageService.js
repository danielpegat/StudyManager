// Study Manager - Local Storage Service
// Uses AsyncStorage for offline/local data persistence
import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@study_manager_tasks';
const USER_KEY = '@study_manager_user';

// Generate a simple UUID
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// ==================== TASKS ====================

export const getAllTasks = async () => {
  try {
    const data = await AsyncStorage.getItem(TASKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting tasks:', error);
    return [];
  }
};

export const saveTasks = async (tasks) => {
  try {
    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error('Error saving tasks:', error);
    return false;
  }
};

export const createTask = async (taskData) => {
  try {
    const tasks = await getAllTasks();
    const newTask = {
      id: generateId(),
      title: taskData.title || '',
      description: taskData.description || '',
      category: taskData.category || 'personal',
      due_date: taskData.due_date || null,
      reminder_date: taskData.reminder_date || null,
      is_completed: false,
      priority: taskData.priority || 'media',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    tasks.unshift(newTask);
    await saveTasks(tasks);
    return newTask;
  } catch (error) {
    console.error('Error creating task:', error);
    return null;
  }
};

export const updateTask = async (taskId, updates) => {
  try {
    const tasks = await getAllTasks();
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index === -1) return null;
    tasks[index] = {
      ...tasks[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    await saveTasks(tasks);
    return tasks[index];
  } catch (error) {
    console.error('Error updating task:', error);
    return null;
  }
};

export const deleteTask = async (taskId) => {
  try {
    const tasks = await getAllTasks();
    const filtered = tasks.filter((t) => t.id !== taskId);
    await saveTasks(filtered);
    return true;
  } catch (error) {
    console.error('Error deleting task:', error);
    return false;
  }
};

export const toggleTaskComplete = async (taskId) => {
  try {
    const tasks = await getAllTasks();
    const index = tasks.findIndex((t) => t.id === taskId);
    if (index === -1) return null;
    tasks[index].is_completed = !tasks[index].is_completed;
    tasks[index].updated_at = new Date().toISOString();
    await saveTasks(tasks);
    return tasks[index];
  } catch (error) {
    console.error('Error toggling task:', error);
    return null;
  }
};

export const getTasksByDate = async (dateString) => {
  try {
    const tasks = await getAllTasks();
    return tasks.filter((t) => {
      if (!t.due_date) return false;
      return t.due_date.startsWith(dateString);
    });
  } catch (error) {
    console.error('Error getting tasks by date:', error);
    return [];
  }
};

export const getTasksByCategory = async (category) => {
  try {
    const tasks = await getAllTasks();
    if (!category || category === 'todas') return tasks;
    return tasks.filter((t) => t.category === category);
  } catch (error) {
    console.error('Error getting tasks by category:', error);
    return [];
  }
};

export const getTaskStats = async () => {
  try {
    const tasks = await getAllTasks();
    const today = new Date().toISOString().split('T')[0];
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.is_completed).length,
      pending: tasks.filter((t) => !t.is_completed).length,
      todayTasks: tasks.filter((t) => t.due_date && t.due_date.startsWith(today)).length,
      overdue: tasks.filter((t) => {
        if (!t.due_date || t.is_completed) return false;
        return t.due_date.split('T')[0] < today;
      }).length,
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return { total: 0, completed: 0, pending: 0, todayTasks: 0, overdue: 0 };
  }
};

// ==================== USER ====================

export const getUser = async () => {
  try {
    const data = await AsyncStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : { name: 'Estudiante', email: '' };
  } catch (error) {
    return { name: 'Estudiante', email: '' };
  }
};

export const saveUser = async (userData) => {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(userData));
    return true;
  } catch (error) {
    return false;
  }
};

// ==================== SEED DATA ====================

export const seedDemoData = async () => {
  const existing = await getAllTasks();
  if (existing.length > 0) return;

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(nextWeek.getDate() + 7);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const demoTasks = [
    {
      title: 'Entregar proyecto integrador',
      description: 'Subir el proyecto al aula virtual antes de la fecha límite',
      category: 'escuela',
      due_date: tomorrow.toISOString(),
      priority: 'alta',
    },
    {
      title: 'Estudiar para examen de redes',
      description: 'Repasar capítulos 4, 5 y 6 del libro',
      category: 'escuela',
      due_date: nextWeek.toISOString(),
      priority: 'alta',
    },
    {
      title: 'Reunión de equipo',
      description: 'Revisar avances del sprint y planificar siguiente iteración',
      category: 'trabajo',
      due_date: today.toISOString(),
      priority: 'media',
    },
    {
      title: 'Hacer ejercicio',
      description: '30 minutos de cardio en el gimnasio',
      category: 'personal',
      due_date: today.toISOString(),
      priority: 'baja',
    },
    {
      title: 'Leer artículo de IA',
      description: 'Leer sobre los últimos avances en redes neuronales',
      category: 'personal',
      due_date: nextWeek.toISOString(),
      priority: 'baja',
    },
    {
      title: 'Preparar presentación',
      description: 'Crear slides para la exposición de programación móvil',
      category: 'escuela',
      due_date: tomorrow.toISOString(),
      priority: 'media',
    },
  ];

  for (const task of demoTasks) {
    await createTask(task);
  }
};
