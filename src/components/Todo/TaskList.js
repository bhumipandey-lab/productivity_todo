import React from "react";
import { useTodo } from "../../contexts/TodoContext";
import TaskItem from "./TaskItem";
import styled from "@emotion/styled";
import { FaFilter, FaSort } from "react-icons/fa";

const PageWrapper = styled.div`
  background: ${(props) =>
    props.theme === "dark"
      ? "linear-gradient(135deg, #2d1f14, #221812)"
      : "linear-gradient(135deg, #ffffff, #f9f5f0)"};
  border-radius: 16px;
  box-shadow: ${(props) =>
    props.theme === "dark"
      ? "0 6px 20px rgba(0, 0, 0, 0.4)"
      : "0 6px 20px rgba(111, 78, 55, 0.12)"};
  padding: 1.5rem;
  transition: all 0.3s ease;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
  background: ${(props) =>
    props.theme === "dark" ? "#1a1410" : "#fffaf5"};
  padding: 1rem 1.5rem;
  border-radius: 12px;
  border: 1px solid
    ${(props) => (props.theme === "dark" ? "#3d2817" : "#e8dcc8")};
  box-shadow: ${(props) =>
    props.theme === "dark"
      ? "inset 0 1px 3px rgba(255,255,255,0.1)"
      : "inset 0 1px 3px rgba(111,78,55,0.1)"};
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 0.6rem;
  align-items: center;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  background: ${(props) =>
    props.active
      ? "linear-gradient(135deg, #6f4e37, #4a3228)"
      : props.theme === "dark"
      ? "#2d1f14"
      : "#f9f5f0"};
  color: ${(props) => (props.active ? "#fff8e1" : "#6f4e37")};
  font-weight: 600;
  font-size: 0.85rem;
  transition: all 0.3s ease;
  box-shadow: ${(props) =>
    props.active
      ? "0 3px 8px rgba(111,78,55,0.3)"
      : "0 2px 5px rgba(111,78,55,0.1)"};

  &:hover {
    transform: translateY(-2px);
  }
`;

const SortSelect = styled.select`
  padding: 0.5rem 1rem;
  border-radius: 20px;
  border: 1px solid
    ${(props) => (props.theme === "dark" ? "#4a3228" : "#e8dcc8")};
  background: ${(props) =>
    props.theme === "dark" ? "#1a1410" : "#fff"};
  color: ${(props) => (props.theme === "dark" ? "#f5e6d3" : "#3d2817")};
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: 0.3s;
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 3rem;
  color: ${(props) => (props.theme === "dark" ? "#c9a882" : "#8b6f47")};
  opacity: 0.9;
  font-size: 1rem;
`;

const TaskList = () => {
  const { state, dispatch } = useTodo();
  const { tasks, filter, sortBy, theme } = state;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return task.category === filter;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case "dueDate":
        return new Date(a.dueDate || "9999-12-31") - new Date(b.dueDate || "9999-12-31");
      case "title":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return (
    <PageWrapper theme={theme}>
      <TopBar theme={theme}>
        <FilterGroup>
          <FaFilter />
          {["all", "active", "completed"].map((f) => (
            <FilterButton
              key={f}
              active={filter === f}
              onClick={() => dispatch({ type: "SET_FILTER", payload: f })}
              theme={theme}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </FilterButton>
          ))}
        </FilterGroup>

        <FilterGroup>
          <FaSort />
          <SortSelect
            value={sortBy}
            onChange={(e) =>
              dispatch({ type: "SET_SORT", payload: e.target.value })
            }
            theme={theme}
          >
            <option value="priority">Priority</option>
            <option value="dueDate">Due Date</option>
            <option value="title">Title</option>
          </SortSelect>
        </FilterGroup>
      </TopBar>

      {sortedTasks.length === 0 ? (
        <EmptyMessage theme={theme}>
          🌿 No tasks yet — add one and start brewing productivity!
        </EmptyMessage>
      ) : (
        sortedTasks.map((task) => <TaskItem key={task.id} task={task} />)
      )}
    </PageWrapper>
  );
};

export default TaskList;
