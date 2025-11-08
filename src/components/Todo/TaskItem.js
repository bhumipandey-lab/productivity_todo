import React, { useState } from "react";
import { useTodo } from "../../contexts/TodoContext";
import styled from "@emotion/styled";
import {
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaChevronDown,
  FaChevronRight,
  FaSync,
  FaExclamationTriangle
} from "react-icons/fa";

const TaskContainer = styled.div`
  background: ${(props) =>
    props.theme === "dark"
      ? "linear-gradient(135deg, #2d1f14, #1a1410)"
      : "linear-gradient(135deg, #ffffff, #f9f5f0)"};
  border-radius: 12px;
  padding: 1.2rem 1.4rem;
  margin-bottom: 1rem;
  border-left: 5px solid ${(props) => props.priorityColor};
  box-shadow: ${(props) =>
    props.theme === "dark"
      ? "0 2px 8px rgba(0,0,0,0.3)"
      : "0 2px 8px rgba(111,78,55,0.1)"};
  transition: transform 0.2s ease;
  cursor: pointer;
  position: relative;

  &:hover {
    transform: translateY(-2px);
  }
`;

const TaskHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.9rem;
  flex: 1;
`;

const Checkbox = styled.input`
  transform: scale(1.2);
  accent-color: #8b6f47;
  cursor: pointer;
`;

const TaskTitle = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1rem;
  font-weight: 600;
  color: ${(props) =>
    props.completed
      ? props.theme === "dark"
        ? "#8b6f47"
        : "#a1887f"
      : props.theme === "dark"
      ? "#f5e6d3"
      : "#3d2817"};
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};
  transition: all 0.3s ease;

  &:focus {
    outline: none;
  }
`;

const SyncIndicator = styled.span`
  margin-left: 8px;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 6px;
  border-radius: 10px;
  background: ${props => {
    if (props.syncing) return 'rgba(255, 209, 102, 0.2)';
    if (props.error) return 'rgba(255, 107, 107, 0.2)';
    return 'transparent';
  }};
  color: ${props => {
    if (props.syncing) return '#e67700';
    if (props.error) return '#c92a2a';
    return 'transparent';
  }};
`;

const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;

  button {
    background: none;
    border: none;
    color: ${(props) => (props.theme === "dark" ? "#c9a882" : "#6d4c41")};
    cursor: pointer;
    transition: 0.3s ease;
    font-size: 0.9rem;
    opacity: 0.8;

    &:hover {
      opacity: 1;
      transform: scale(1.1);
    }
  }
`;

const TaskDetails = styled.div`
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid
    ${(props) => (props.theme === "dark" ? "#3d2817" : "#e8dcc8")};
  font-size: 0.9rem;
  color: ${(props) =>
    props.theme === "dark" ? "#d7c2b1" : "#5d4037"};
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const TaskInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const TaskMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.85rem;
  color: ${(props) => (props.theme === "dark" ? "#c9a882" : "#8b6f47")};
`;

const CategoryBadge = styled.span`
  padding: 0.3rem 0.6rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(props) => props.color};
  color: white;
`;

const DueDate = styled.span`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;

const TaskItem = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [showDetails, setShowDetails] = useState(false);
  const { state, dispatch } = useTodo();
  const { theme } = state;

  const getCategoryColor = (category) => {
    const colors = {
      "important-urgent": "#8b4513",
      "important-not-urgent": "#6f4e37",
      "urgent-not-important": "#d4a574",
      "not-important-not-urgent": "#8b6f47",
    };
    return colors[category] || "#8b6f47";
  };

  const getCategoryLabel = (category) => {
    const labels = {
      "important-urgent": "🚨 Urgent & Important",
      "important-not-urgent": "⭐ Important",
      "urgent-not-important": "⚡ Urgent",
      "not-important-not-urgent": "💤 Not Urgent",
    };
    return labels[category];
  };

  const formatDueDate = (dueDate) => {
    if (!dueDate) return "No due date";
    const date = new Date(dueDate);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  const handleToggle = () => {
    dispatch({ type: "TOGGLE_TASK", payload: task.id });
  };

  const handleDelete = () => {
    dispatch({ type: "DELETE_TASK", payload: task.id });
  };

  const handleEdit = () => {
    if (isEditing && editTitle.trim()) {
      dispatch({
        type: "EDIT_TASK",
        payload: { id: task.id, updates: { title: editTitle.trim() } },
      });
    }
    setIsEditing(!isEditing);
  };

  return (
    <TaskContainer
      theme={theme}
      onClick={() => setShowDetails(!showDetails)}
      priorityColor={getCategoryColor(task.category)}
    >
      <TaskHeader>
        <LeftSection>
          <Checkbox
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
            onClick={(e) => e.stopPropagation()}
          />

          {isEditing ? (
            <TaskTitle
              as="input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.key === "Enter" && handleEdit()}
              theme={theme}
            />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <TaskTitle
                as="div"
                completed={task.completed}
                theme={theme}
              >
                {task.title}
              </TaskTitle>
              
              {/* Sync Status Indicators */}
              {task.isSyncing && (
                <SyncIndicator syncing title="Syncing with server...">
                  <FaSync style={{ animation: 'spin 1s linear infinite' }} />
                  Syncing
                </SyncIndicator>
              )}
              
              {task.syncFailed && (
                <SyncIndicator error title="Failed to sync - saved locally">
                  <FaExclamationTriangle />
                  Offline
                </SyncIndicator>
              )}
            </div>
          )}
        </LeftSection>

        <ActionGroup theme={theme}>
          {isEditing ? (
            <>
              <button onClick={handleEdit}>
                <FaSave />
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditTitle(task.title);
                }}
              >
                <FaTimes />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                }}
              >
                <FaEdit />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }}
              >
                <FaTrash />
              </button>
            </>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowDetails(!showDetails);
            }}
          >
            {showDetails ? <FaChevronDown /> : <FaChevronRight />}
          </button>
        </ActionGroup>
      </TaskHeader>

      {showDetails && (
        <TaskDetails theme={theme}>
          <TaskInfo>
            <TaskMeta theme={theme}>
              <CategoryBadge color={getCategoryColor(task.category)}>
                {getCategoryLabel(task.category)}
              </CategoryBadge>
              <DueDate>
                📅 {formatDueDate(task.dueDate)}
              </DueDate>
              {task.description && (
                <div>
                  📝 {task.description}
                </div>
              )}
            </TaskMeta>
          </TaskInfo>
        </TaskDetails>
      )}
    </TaskContainer>
  );
};

export default TaskItem;