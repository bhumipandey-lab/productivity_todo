import React, { useState } from 'react';
import { useTodo } from '../../contexts/TodoContext';
import styled from '@emotion/styled';
import { FaPlus, FaRocket, FaCalendar } from 'react-icons/fa';

const FormContainer = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #2d1f14 0%, #221812 100%)' 
    : 'linear-gradient(135deg, #ffffff 0%, #f9f5f0 100%)'};
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
    : '0 4px 12px rgba(111, 78, 55, 0.1)'};
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${props => props.theme === 'dark'
      ? 'linear-gradient(135deg, #6f4e37 0%, #4a3228 100%)'
      : 'linear-gradient(135deg, #d4a574 0%, #b8956a 100%)'};
  }
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: ${props => props.theme === 'dark' 
      ? '0 6px 20px rgba(0, 0, 0, 0.4)' 
      : '0 6px 20px rgba(111, 78, 55, 0.15)'};
  }
`;

const Form = styled.form`
  display: grid;
  gap: 1rem;
  grid-template-columns: 2fr 1fr 1fr auto;
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  border-radius: 8px;
  font-size: 0.9rem;
  background: ${props => props.theme === 'dark' ? '#1a1410' : '#ffffff'};
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  transition: all 0.3s ease;
  font-weight: 500;
  
  &::placeholder {
    color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
    opacity: 0.6;
  }
  
  &:focus {
    outline: none;
    border-color: #d4a574;
    box-shadow: 0 0 0 2px rgba(212, 165, 116, 0.2);
  }
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  border-radius: 8px;
  font-size: 0.9rem;
  background: ${props => props.theme === 'dark' ? '#1a1410' : '#ffffff'};
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  transition: all 0.3s ease;
  font-weight: 500;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #d4a574;
    box-shadow: 0 0 0 2px rgba(212, 165, 116, 0.2);
  }
`;

const DateInput = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const DateIcon = styled(FaCalendar)`
  position: absolute;
  left: 12px;
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  font-size: 0.9rem;
  pointer-events: none;
`;

const DatePicker = styled.input`
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  border-radius: 8px;
  font-size: 0.9rem;
  background: ${props => props.theme === 'dark' ? '#1a1410' : '#ffffff'};
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  transition: all 0.3s ease;
  font-weight: 500;
  width: 100%;
  cursor: pointer;
  
  &::placeholder {
    color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
    opacity: 0.6;
  }
  
  &:focus {
    outline: none;
    border-color: #d4a574;
    box-shadow: 0 0 0 2px rgba(212, 165, 116, 0.2);
  }
`;

const CategoryBadge = styled.div`
  padding: 0.75rem 1rem;
  color: white;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
    : '0 2px 8px rgba(111, 78, 55, 0.1)'};
  transition: all 0.3s ease;
`;

const AddButton = styled.button`
  padding: 0.75rem 1rem;
  background: ${props => props.theme === 'dark'
    ? 'linear-gradient(135deg, #6f4e37 0%, #4a3228 100%)'
    : 'linear-gradient(135deg, #d4a574 0%, #b8956a 100%)'};
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 2px 8px rgba(0, 0, 0, 0.3)' 
    : '0 2px 8px rgba(111, 78, 55, 0.1)'};
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: ${props => props.theme === 'dark' 
      ? '0 4px 12px rgba(0, 0, 0, 0.4)' 
      : '0 4px 12px rgba(111, 78, 55, 0.15)'};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('important-urgent');
  const [dueDate, setDueDate] = useState('');
  const { state, api } = useTodo();
  const { theme } = state;

  // Safety check - don't render if no user
  if (!state.user) {
    return null;
  }

  // Helper function to get priority level from category
  const getPriorityLevel = (cat) => {
    const priorityMap = {
      'important-urgent': 1,
      'important-not-urgent': 2,
      'urgent-not-important': 3,
      'not-important-not-urgent': 4
    };
    return priorityMap[cat] || 2;
  };

  // Helper function to get category color
  const getCategoryColor = (cat) => {
    const colors = {
      'important-urgent': '#8b4513',
      'important-not-urgent': '#6f4e37',
      'urgent-not-important': '#d4a574',
      'not-important-not-urgent': '#8b6f47'
    };
    return colors[cat];
  };

  // Helper function to get category label
  const getCategoryLabel = (cat) => {
    const labels = {
      'important-urgent': '🚨 Urgent & Important',
      'important-not-urgent': '⭐ Important',
      'urgent-not-important': '⚡ Urgent',
      'not-important-not-urgent': '💤 Not Urgent'
    };
    return labels[cat];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Double safety check
    if (!state.user || !state.user.username) {
      alert("Please log in first!");
      return;
    }

    if (title.trim()) {
      const newTask = {
        title: title.trim(),
        category,
        priority: getPriorityLevel(category),
        description: "",
        dueDate: dueDate || null
      };

      try {
        // Use the API from context to add task
        const result = await api.addTask(state.user.username, newTask);
        
        if (result.success) {
          console.log("✅ Task saved successfully!");
          setTitle("");
          setCategory("important-urgent");
          setDueDate("");
        } else {
          alert("⚠️ " + result.message);
        }
      } catch (error) {
        console.error("❌ Error adding task:", error);
        alert("⚠️ Error adding task");
      }
    } else {
      alert("Please enter a task title!");
    }
  };

  // Get tomorrow's date for the min attribute (can't set due date in past)
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <FormContainer theme={theme}>
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          theme={theme}
        />
        
        <Select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)} 
          theme={theme}
        >
          <option value="important-urgent">🚨 Urgent & Important</option>
          <option value="important-not-urgent">⭐ Important</option>
          <option value="urgent-not-important">⚡ Urgent</option>
          <option value="not-important-not-urgent">💤 Not Urgent</option>
        </Select>
        
        <DateInput>
          <DateIcon theme={theme} />
          <DatePicker
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            min={getTomorrowDate()}
            theme={theme}
            placeholder="Select due date"
          />
        </DateInput>
        
        <CategoryBadge 
          style={{ background: getCategoryColor(category) }}
          theme={theme}
        >
          <FaRocket />
          {getCategoryLabel(category)}
        </CategoryBadge>
        
        <AddButton type="submit" theme={theme}>
          <FaPlus />
          Add Task
        </AddButton>
      </Form>
    </FormContainer>
  );
};

export default TaskForm;