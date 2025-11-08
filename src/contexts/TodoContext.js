import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const TodoContext = createContext();

const initialState = {
  tasks: [],
  user: null,
  filter: 'all',
  sortBy: 'priority',
  theme: 'light',
  view: 'list',
  selectedTags: [],
  showCompleted: true,
  loading: false,
  error: null,
  lastSync: null
};

const API_BASE = 'http://localhost:5000';

const todoReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_TASKS':
      return { 
        ...state, 
        tasks: action.payload, 
        loading: false,
        lastSync: new Date().toISOString()
      };
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
        loading: false
      };
    case 'EDIT_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.updates }
            : task
        )
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { 
                ...task, 
                completed: !task.completed,
                completedAt: !task.completed ? new Date().toISOString() : null 
              }
            : task
        )
      };
    case 'ADD_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? {
                ...task,
                subtasks: [...task.subtasks, {
                  id: uuidv4(),
                  title: action.payload.title,
                  completed: false
                }]
              }
            : task
        )
      };
    case 'TOGGLE_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? {
                ...task,
                subtasks: task.subtasks.map(subtask =>
                  subtask.id === action.payload.subtaskId
                    ? { ...subtask, completed: !subtask.completed }
                    : subtask
                )
              }
            : task
        )
      };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_SORT':
      return { ...state, sortBy: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    case 'SET_VIEW':
      return { ...state, view: action.payload };
    case 'TOGGLE_TAG':
      return {
        ...state,
        selectedTags: state.selectedTags.includes(action.payload)
          ? state.selectedTags.filter(tag => tag !== action.payload)
          : [...state.selectedTags, action.payload]
      };
    case 'TOGGLE_SHOW_COMPLETED':
      return { ...state, showCompleted: !state.showCompleted };
    case 'LOAD_TASKS':
      return { ...state, tasks: action.payload };
    case 'REORDER_TASKS':
      return { ...state, tasks: action.payload };
    case 'ADD_TIME_SPENT':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.taskId
            ? { ...task, timeSpent: (task.timeSpent || 0) + action.payload.minutes }
            : task
        )
      };
    case 'SYNC_COMPLETE':
      return { ...state, lastSync: new Date().toISOString() };
    default:
      return state;
  }
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Enhanced API functions with localStorage fallback
  const api = {
    // Add login function
    login: async (username, password) => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const response = await fetch(`${API_BASE}/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ username, password }),
        });
        
        const data = await response.json();
        
        if (data.success) {
          dispatch({ type: 'SET_USER', payload: data.user });
          // Fetch tasks after successful login
          await api.fetchTasks(data.user.username);
          return { success: true };
        } else {
          dispatch({ type: 'SET_ERROR', payload: data.message });
          return { success: false, message: data.message };
        }
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: 'Network error' });
        return { success: false, message: 'Network error' };
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    },

    // Fetch tasks with localStorage fallback
    fetchTasks: async (username) => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const response = await fetch(`${API_BASE}/tasks/${username}`);
        const data = await response.json();
        
        if (data.success) {
          dispatch({ type: 'SET_TASKS', payload: data.tasks });
          console.log('✅ Loaded tasks from database');
          return { success: true, source: 'database' };
        } else {
          // If database fails, use localStorage
          const savedTasks = localStorage.getItem('productivity-tasks');
          if (savedTasks) {
            const tasks = JSON.parse(savedTasks);
            dispatch({ type: 'SET_TASKS', payload: tasks });
            console.log('⚠️ Using localStorage as fallback');
            return { success: true, source: 'localStorage' };
          }
          throw new Error(data.message);
        }
      } catch (error) {
        console.error('❌ Failed to fetch tasks:', error);
        // Try localStorage as last resort
        const savedTasks = localStorage.getItem('productivity-tasks');
        if (savedTasks) {
          const tasks = JSON.parse(savedTasks);
          dispatch({ type: 'SET_TASKS', payload: tasks });
          console.log('📂 Using localStorage due to network error');
          return { success: true, source: 'localStorage-fallback' };
        }
        dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch tasks' });
        return { success: false, message: 'Failed to fetch tasks' };
      }
    },

    // Add task with immediate localStorage update
    addTask: async (username, taskData) => {
      // Define tempTask outside the try block so it's accessible in catch
      const tempTask = {
        id: uuidv4(), // Temporary ID for immediate UI update
        title: taskData.title,
        category: taskData.category || 'important-urgent',
        priority: taskData.priority || 'medium',
        description: taskData.description || '',
        dueDate: taskData.dueDate || null,
        completed: false,
        createdAt: new Date().toISOString(),
        subtasks: [],
        notes: '',
        tags: [],
        timeSpent: 0,
        isSyncing: true // Mark as syncing
      };
      
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        
        // Immediately update UI and localStorage
        dispatch({ type: 'ADD_TASK', payload: tempTask });
        
        // Then sync with backend
        const response = await fetch(`${API_BASE}/add-task`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username,
            title: taskData.title,
            category: taskData.category || 'important-urgent',
            description: taskData.description || '',
            priority: taskData.priority || 'medium',
            due_date: taskData.dueDate || null
          }),
        });
        
        const data = await response.json();
        
        if (data.success) {
          // Update task with real ID from database and remove syncing flag
          dispatch({
            type: 'EDIT_TASK',
            payload: {
              id: tempTask.id,
              updates: {
                id: data.taskId,
                isSyncing: false
              }
            }
          });
          console.log('✅ Task synced with database');
          return { success: true, taskId: data.taskId };
        } else {
          // Keep task in localStorage but mark as not synced
          dispatch({
            type: 'EDIT_TASK',
            payload: {
              id: tempTask.id,
              updates: {
                isSyncing: false,
                syncFailed: true
              }
            }
          });
          console.warn('⚠️ Task saved locally but sync failed');
          return { success: false, message: data.message };
        }
      } catch (error) {
        // Network error - keep task locally but mark sync as failed
        dispatch({
          type: 'EDIT_TASK',
          payload: {
            id: tempTask.id,
            updates: {
              isSyncing: false,
              syncFailed: true
            }
          }
        });
        console.error('❌ Network error, task saved locally');
        return { success: false, message: 'Network error, task saved locally' };
      }
    },

    // Toggle task with optimistic updates
    toggleTask: async (taskId, completed) => {
      // Optimistically update UI first
      dispatch({ type: 'TOGGLE_TASK', payload: taskId });
      
      try {
        const response = await fetch(`${API_BASE}/tasks/${taskId}/toggle`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ completed }),
        });
        
        const data = await response.json();
        
        if (!data.success) {
          console.warn('⚠️ Toggle sync failed, but UI updated');
        }
        return data;
      } catch (error) {
        console.warn('⚠️ Network error, toggle saved locally');
        return { success: false, message: 'Network error, saved locally' };
      }
    },

    // Delete task with optimistic updates
    deleteTask: async (taskId) => {
      // Store task for potential undo
      const taskToDelete = state.tasks.find(task => task.id === taskId);
      
      // Optimistically remove from UI
      dispatch({ type: 'DELETE_TASK', payload: taskId });
      
      try {
        const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
          method: 'DELETE',
        });
        
        const data = await response.json();
        
        if (!data.success) {
          console.warn('⚠️ Delete sync failed, but removed from UI');
          // Could implement undo functionality here
        }
        return data;
      } catch (error) {
        console.warn('⚠️ Network error, deleted locally');
        return { success: false, message: 'Network error, deleted locally' };
      }
    }
  };

  // Load initial state from localStorage
  useEffect(() => {
    const loadPersistedState = () => {
      try {
        const savedTasks = localStorage.getItem('productivity-tasks');
        const savedUser = localStorage.getItem('productivity-user');
        const savedTheme = localStorage.getItem('productivity-theme');
        const savedSettings = localStorage.getItem('productivity-settings');
        const savedFilter = localStorage.getItem('productivity-filter');
        const savedSort = localStorage.getItem('productivity-sort');
        
        if (savedTasks) {
          const tasks = JSON.parse(savedTasks);
          dispatch({ type: 'LOAD_TASKS', payload: tasks });
          console.log('📂 Loaded', tasks.length, 'tasks from localStorage');
        }
        
        if (savedUser) {
          const user = JSON.parse(savedUser);
          dispatch({ type: 'SET_USER', payload: user });
        }
        
        if (savedTheme) {
          dispatch({ type: 'SET_THEME', payload: savedTheme });
        }
        
        if (savedSettings) {
          const settings = JSON.parse(savedSettings);
          dispatch({ type: 'SET_VIEW', payload: settings.view });
          dispatch({ type: 'SET_SORT', payload: settings.sortBy });
        }
        
        if (savedFilter) {
          dispatch({ type: 'SET_FILTER', payload: savedFilter });
        }
        
        if (savedSort) {
          dispatch({ type: 'SET_SORT', payload: savedSort });
        }
      } catch (error) {
        console.error('Error loading persisted state:', error);
      }
    };

    loadPersistedState();
  }, []);

  // Enhanced localStorage persistence
  useEffect(() => {
    if (state.tasks.length > 0) {
      localStorage.setItem('productivity-tasks', JSON.stringify(state.tasks));
      console.log('💾 Saved', state.tasks.length, 'tasks to localStorage');
    }
  }, [state.tasks]);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('productivity-user', JSON.stringify(state.user));
    }
  }, [state.user]);

  useEffect(() => {
    localStorage.setItem('productivity-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    localStorage.setItem('productivity-settings', JSON.stringify({
      view: state.view,
      sortBy: state.sortBy
    }));
  }, [state.view, state.sortBy]);

  useEffect(() => {
    localStorage.setItem('productivity-filter', state.filter);
  }, [state.filter]);

  useEffect(() => {
    localStorage.setItem('productivity-sort', state.sortBy);
  }, [state.sortBy]);

  const value = {
    state,
    dispatch,
    api
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider');
  }
  return context;
};