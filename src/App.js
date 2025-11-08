import React, { useState } from 'react';
import { TodoProvider, useTodo } from './contexts/TodoContext';
import Navigation from './components/Navigation/Navigation';
import Login from './components/Auth/Login';
import Dashboard from './components/Dashboard/Dashboard';
import TaskForm from './components/Todo/TaskForm';
import TaskList from './components/Todo/TaskList';
import CalendarView from './components/Calendar/CalendarView';
import Analytics from './components/Analytics/Analytics';
import SyncStatus from './components/Common/SyncStatus'; // Add this import
import styled from '@emotion/styled';

const AppContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)' 
    : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'};
  transition: all 0.3s ease;
`;

const MainContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  min-height: calc(100vh - 120px);
`;

const AppContent = () => {
  const { state } = useTodo();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Show login if no user
  if (!state.user) {
    return <Login />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'tasks':
        return (
          <>
            <TaskForm />
            <TaskList />
          </>
        );
      case 'calendar':
        return <CalendarView />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppContainer theme={state.theme}>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <MainContent>
        {renderContent()}
      </MainContent>
      
      <SyncStatus /> {/* Add this line */}
    </AppContainer>
  );
};

function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  );
}

export default App;