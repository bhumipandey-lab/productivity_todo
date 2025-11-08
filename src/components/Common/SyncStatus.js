import React from 'react';
import { useTodo } from '../../contexts/TodoContext';
import styled from '@emotion/styled';

const SyncStatusContainer = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
  z-index: 1000;
  backdrop-filter: blur(10px);
  border: 1px solid;
  
  background: ${props => {
    switch (props.status) {
      case 'syncing': return 'rgba(255, 209, 102, 0.9)';
      case 'error': return 'rgba(255, 107, 107, 0.9)';
      case 'success': return 'rgba(81, 207, 102, 0.9)';
      default: return 'rgba(173, 181, 189, 0.9)';
    }
  }};
  
  color: ${props => props.status === 'syncing' ? '#333' : 'white'};
  border-color: ${props => {
    switch (props.status) {
      case 'syncing': return '#ffd166';
      case 'error': return '#ff6b6b';
      case 'success': return '#51cf66';
      default: return '#adb5bd';
    }
  }};
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
`;

const SyncStatus = () => {
  const { state } = useTodo();
  
  // If no user or no tasks, don't show status
  if (!state.user || state.tasks.length === 0) {
    return null;
  }
  
  const unsyncedTasks = state.tasks.filter(task => task.syncFailed);
  const syncingTasks = state.tasks.filter(task => task.isSyncing);
  
  let status = 'success';
  let message = 'All changes saved';
  
  if (syncingTasks.length > 0) {
    status = 'syncing';
    message = `Syncing ${syncingTasks.length} task${syncingTasks.length > 1 ? 's' : ''}...`;
  } else if (unsyncedTasks.length > 0) {
    status = 'error';
    message = `${unsyncedTasks.length} task${unsyncedTasks.length > 1 ? 's' : ''} not synced`;
  }
  
  return (
    <SyncStatusContainer status={status}>
      {message}
    </SyncStatusContainer>
  );
};

export default SyncStatus;