import React, { useState } from 'react';
import { useTodo } from '../../contexts/TodoContext';
import styled from '@emotion/styled';
import { FaChevronLeft, FaChevronRight, FaPlus, FaCalendarCheck } from 'react-icons/fa';

const CalendarContainer = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #2d1f14 0%, #221812 100%)' 
    : 'linear-gradient(135deg, #ffffff 0%, #f9f5f0 100%)'};
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
    : '0 4px 12px rgba(111, 78, 55, 0.1)'};
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  margin-bottom: 1.5rem;
`;

const CalendarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
`;

const NavigationButton = styled.button`
  background: ${props => props.theme === 'dark' ? '#1a1410' : '#ffffff'};
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 0.85rem;

  &:hover {
    background: ${props => props.theme === 'dark' ? '#2d1f14' : '#f9f5f0'};
    border-color: ${props => props.theme === 'dark' ? '#6f4e37' : '#c9935a'};
    color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
    transform: translateY(-1px);
  }
`;

const CalendarTitle = styled.h2`
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  font-size: 1.3rem;
  font-weight: 600;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CalendarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
  border: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
  border-radius: 8px;
  overflow: hidden;
`;

const DayHeader = styled.div`
  background: ${props => props.theme === 'dark' ? '#1a1410' : '#f9f5f0'};
  padding: 0.75rem;
  text-align: center;
  font-weight: 600;
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  font-size: 0.85rem;
  border-bottom: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
`;

const DayCell = styled.div`
  background: ${props => props.theme === 'dark' ? '#1a1410' : '#ffffff'};
  padding: 0.75rem;
  min-height: 100px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;

  &:hover {
    background: ${props => props.theme === 'dark' ? '#2d1f14' : '#f9f5f0'};
    transform: scale(1.02);
    z-index: 1;
  }

  ${props => props.isToday && `
    border-color: #d4a574;
    background: ${props.theme === 'dark' ? '#2d1f14' : '#f9f5f0'};
  `}

  ${props => props.hasTasks && `
    background: ${props.theme === 'dark' ? '#1a2a1a' : '#f0f8f0'};
  `}

  ${props => props.isOtherMonth && `
    opacity: 0.4;
    background: ${props.theme === 'dark' ? '#1a1410' : '#f9f5f0'};
  `}

  ${props => props.isSelected && `
    border-color: #8b4513;
    background: ${props.theme === 'dark' ? '#2d1f14' : '#f9f5f0'};
  `}
`;

const DayNumber = styled.div`
  font-weight: ${props => props.isToday ? '700' : '600'};
  color: ${props => props.isToday ? '#d4a574' : (props.theme === 'dark' ? '#f5e6d3' : '#3d2817')};
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
`;

const TaskDots = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  margin-bottom: 0.25rem;
`;

const TaskDot = styled.div`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${props => props.color};
  flex-shrink: 0;
`;

const TaskCount = styled.div`
  font-size: 0.7rem;
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  font-weight: 500;
  margin-top: 0.25rem;
`;

const TaskPreview = styled.div`
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: ${props => props.theme === 'dark' ? '#2d1f14' : '#ffffff'};
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  border-radius: 6px;
  padding: 0.5rem;
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 4px 12px rgba(0, 0, 0, 0.4)' 
    : '0 4px 12px rgba(111, 78, 55, 0.15)'};
  z-index: 10;
  min-width: 150px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
`;

const TaskPreviewItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0;
  font-size: 0.75rem;
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  
  &:not(:last-child) {
    border-bottom: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
  }
`;

const QuickAddButton = styled.button`
  background: linear-gradient(135deg, #8b6f47 0%, #6f4e37 100%);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(139, 111, 71, 0.3);
  }
`;

const CalendarStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const StatCard = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #2d1f14, #221812)' 
    : 'linear-gradient(135deg, #ffffff, #f9f5f0)'};
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.8rem;
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
`;

const SelectedDatePanel = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #2d1f14, #221812)' 
    : 'linear-gradient(135deg, #ffffff, #f9f5f0)'};
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
  margin-top: 1.5rem;
`;

const SelectedDateTitle = styled.h3`
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const TaskList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const TaskItemStyled = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: ${props => props.theme === 'dark' ? '#1a1410' : '#ffffff'};
  border: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
  border-radius: 6px;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.theme === 'dark' ? '#2d1f14' : '#f9f5f0'};
  }
`;

const TaskInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const TaskStatus = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.completed ? '#51cf66' : '#ffd166'};
`;

const TaskTitle = styled.span`
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  font-size: 0.9rem;
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
  opacity: ${props => props.completed ? 0.7 : 1};
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 2rem;
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  font-style: italic;
`;

const CalendarView = () => {
  const { state, dispatch } = useTodo();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [hoveredCell, setHoveredCell] = useState(null);
  const { theme } = state;

  const tasksWithDueDates = state.tasks.filter(task => task.dueDate);

  // Calendar statistics
  const upcomingTasks = tasksWithDueDates.filter(task => 
    new Date(task.dueDate) > new Date() && !task.completed
  ).length;

  const overdueTasks = tasksWithDueDates.filter(task => 
    new Date(task.dueDate) < new Date() && !task.completed
  ).length;

  const completedTasks = tasksWithDueDates.filter(task => task.completed).length;

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const getTasksForDate = (date) => {
    return tasksWithDueDates.filter(task => {
      const taskDate = new Date(task.dueDate);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  const handleDateClick = (date) => {
    if (date) {
      setSelectedDate(date);
    }
  };

  const handleQuickAdd = () => {
    alert(`Quick add task for ${selectedDate.toLocaleDateString()}`);
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Add cells for each day of the month
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
    days.push(date);
  }

  // Add empty cells for days after the last day of the month to complete the grid
  const totalCells = 42; // 6 rows * 7 days
  while (days.length < totalCells) {
    days.push(null);
  }

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getCategoryColor = (category) => {
    const colors = {
      'important-urgent': '#8b4513',
      'important-not-urgent': '#6f4e37',
      'urgent-not-important': '#d4a574',
      'not-important-not-urgent': '#8b6f47'
    };
    return colors[category];
  };

  const getCategoryLabel = (category) => {
    const labels = {
      'important-urgent': '🚨',
      'important-not-urgent': '⭐',
      'urgent-not-important': '⚡',
      'not-important-not-urgent': '💤'
    };
    return labels[category];
  };

  const selectedDateTasks = getTasksForDate(selectedDate);

  return (
    <div>
      <CalendarContainer theme={theme}>
        <CalendarHeader theme={theme}>
          <NavigationButton 
            onClick={() => navigateMonth(-1)} 
            theme={theme}
          >
            <FaChevronLeft />
            Previous
          </NavigationButton>
          
          <CalendarTitle theme={theme}>
            <FaCalendarCheck />
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </CalendarTitle>
          
          <NavigationButton 
            onClick={() => navigateMonth(1)} 
            theme={theme}
          >
            Next
            <FaChevronRight />
          </NavigationButton>
        </CalendarHeader>

        {/* Calendar Statistics */}
        <CalendarStats>
          <StatCard theme={theme}>
            <StatNumber theme={theme}>{upcomingTasks}</StatNumber>
            <StatLabel theme={theme}>Upcoming</StatLabel>
          </StatCard>
          <StatCard theme={theme}>
            <StatNumber theme={theme}>{overdueTasks}</StatNumber>
            <StatLabel theme={theme}>Overdue</StatLabel>
          </StatCard>
          <StatCard theme={theme}>
            <StatNumber theme={theme}>{completedTasks}</StatNumber>
            <StatLabel theme={theme}>Completed</StatLabel>
          </StatCard>
        </CalendarStats>

        <CalendarGrid theme={theme}>
          {dayNames.map(day => (
            <DayHeader key={day} theme={theme}>{day}</DayHeader>
          ))}
          
          {days.map((date, index) => {
            const isToday = date && date.toDateString() === new Date().toDateString();
            const isOtherMonth = date && date.getMonth() !== currentDate.getMonth();
            const isSelected = date && date.toDateString() === selectedDate.toDateString();
            const isHovered = date && date.toDateString() === hoveredCell;
            const tasks = date ? getTasksForDate(date) : [];
            const completedTasksCount = tasks.filter(task => task.completed).length;
            
            return (
              <DayCell
                key={index}
                theme={theme}
                isToday={isToday}
                hasTasks={tasks.length > 0}
                isOtherMonth={isOtherMonth}
                isSelected={isSelected}
                onClick={() => handleDateClick(date)}
                onMouseEnter={() => setHoveredCell(date ? date.toDateString() : null)}
                onMouseLeave={() => setHoveredCell(null)}
              >
                {date && (
                  <>
                    <DayNumber isToday={isToday} theme={theme}>
                      {date.getDate()}
                    </DayNumber>
                    
                    {tasks.length > 0 && (
                      <>
                        <TaskDots>
                          {tasks.slice(0, 6).map(task => (
                            <TaskDot
                              key={task.id}
                              color={getCategoryColor(task.category)}
                              title={task.title}
                            />
                          ))}
                        </TaskDots>
                        
                        <TaskCount theme={theme}>
                          {tasks.length} task{tasks.length !== 1 ? 's' : ''}
                          {completedTasksCount > 0 && ` • ${completedTasksCount} done`}
                        </TaskCount>

                        {isHovered && (
                          <TaskPreview theme={theme}>
                            {tasks.slice(0, 3).map(task => (
                              <TaskPreviewItem key={task.id} theme={theme}>
                                <span>{getCategoryLabel(task.category)}</span>
                                <span style={{ 
                                  textDecoration: task.completed ? 'line-through' : 'none',
                                  opacity: task.completed ? 0.7 : 1
                                }}>
                                  {task.title}
                                </span>
                              </TaskPreviewItem>
                            ))}
                            {tasks.length > 3 && (
                              <TaskPreviewItem theme={theme}>
                                <span>...</span>
                                <span>+{tasks.length - 3} more</span>
                              </TaskPreviewItem>
                            )}
                          </TaskPreview>
                        )}
                      </>
                    )}
                  </>
                )}
              </DayCell>
            );
          })}
        </CalendarGrid>
      </CalendarContainer>

      {/* Selected Date Panel */}
      <SelectedDatePanel theme={theme}>
        <SelectedDateTitle theme={theme}>
          📅 Tasks for {selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
          <QuickAddButton onClick={handleQuickAdd}>
            <FaPlus />
            Add Task
          </QuickAddButton>
        </SelectedDateTitle>

        <TaskList>
          {selectedDateTasks.length > 0 ? (
            selectedDateTasks.map(task => (
              <TaskItemStyled key={task.id} theme={theme}>
                <TaskInfo>
                  <TaskStatus completed={task.completed} />
                  <TaskTitle completed={task.completed} theme={theme}>
                    {getCategoryLabel(task.category)} {task.title}
                  </TaskTitle>
                </TaskInfo>
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: theme === 'dark' ? '#c9a882' : '#8b6f47' 
                }}>
                  {task.completed ? '✅ Completed' : '⏳ Pending'}
                </div>
              </TaskItemStyled>
            ))
          ) : (
            <EmptyState theme={theme}>
              No tasks scheduled for this date
            </EmptyState>
          )}
        </TaskList>
      </SelectedDatePanel>
    </div>
  );
};

export default CalendarView;