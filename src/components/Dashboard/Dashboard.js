import React from "react";
import { useTodo } from "../../contexts/TodoContext";
import styled from "@emotion/styled";
import { Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

// Styled Components
const DashboardWrapper = styled.div`
  padding: 1.5rem;
  max-width: 1400px;
  margin: 0 auto;
  background: ${(props) =>
    props.theme === "dark" ? "#1a1410" : "#faf8f6"};
  min-height: calc(100vh - 80px);
`;

const HeaderSection = styled.div`
  margin-bottom: 2rem;
`;

const DashboardTitle = styled.h1`
  font-size: 1.8rem;
  font-weight: 600;
  color: ${(props) => (props.theme === "dark" ? "#f5e6d3" : "#3d2817")};
  margin-bottom: 0.25rem;
`;

const DashboardSubtitle = styled.p`
  font-size: 0.9rem;
  color: ${(props) => (props.theme === "dark" ? "#c9a882" : "#6f4e37")};
`;

const MainGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: ${(props) =>
    props.theme === "dark"
      ? "linear-gradient(135deg, #2d1f14, #221812)"
      : "linear-gradient(135deg, #ffffff, #f9f5f0)"};
  padding: 1.25rem;
  border-radius: 12px;
  border: 1px solid
    ${(props) => (props.theme === "dark" ? "#4a3228" : "#e8dcc8")};
  box-shadow: ${(props) =>
    props.theme === "dark"
      ? "0 2px 8px rgba(0, 0, 0, 0.2)"
      : "0 2px 8px rgba(111, 78, 55, 0.08)"};
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
`;

const ChartCard = styled(StatCard)`
  height: 100%;
`;

const DailySummaryCard = styled(StatCard)`
  text-align: center;
  color: ${(props) => (props.theme === "dark" ? "#f5e6d3" : "#3d2817")};
`;

const SummaryHeader = styled.h3`
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
`;

const SummaryStats = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
`;

const SummaryItem = styled.div`
  background: ${(props) =>
    props.theme === "dark" ? "#1a1410" : "#fff"};
  padding: 0.8rem;
  border-radius: 8px;
  border: 1px solid
    ${(props) => (props.theme === "dark" ? "#3d2817" : "#e8dcc8")};
  font-size: 0.9rem;
`;

const SummaryMessage = styled.p`
  font-size: 0.85rem;
  color: ${(props) => (props.theme === "dark" ? "#c9a882" : "#6f4e37")};
  opacity: 0.9;
`;

const ChartContainer = styled.div`
  height: 250px;
`;

const Dashboard = () => {
  const { state } = useTodo();
  const { tasks, theme } = state;

  const today = new Date().toISOString().split("T")[0];

  // Filter tasks for today
  const tasksCompletedToday = tasks.filter(
    (t) => t.completed && t.completedAt && t.completedAt.startsWith(today)
  ).length;

  const overdueTasks = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) < new Date() && !t.completed
  ).length;

  const pendingTasks = tasks.filter((t) => !t.completed).length;

  const totalTasks = tasks.length || 1;
  const completionRate = Math.round((tasksCompletedToday / totalTasks) * 100);

  // Message based on performance
  const getMotivation = () => {
    if (completionRate >= 80)
      return "🔥 Great job! You’re smashing your goals!";
    if (completionRate >= 50)
      return "💪 Keep it up! You’re halfway there.";
    if (completionRate > 0)
      return "🌱 Small progress is still progress.";
    return "☕ Start with one task to build momentum.";
  };

  // Charts
  const categoryCounts = {
    urgent: tasks.filter((t) => t.category === "important-urgent").length,
    important: tasks.filter((t) => t.category === "important-not-urgent").length,
    others: tasks.filter((t) => t.category === "not-important-not-urgent").length,
  };

  const distributionChartData = {
    labels: ["🚨 Urgent", "⭐ Important", "🕒 Others"],
    datasets: [
      {
        data: [
          categoryCounts.urgent,
          categoryCounts.important,
          categoryCounts.others,
        ],
        backgroundColor: ["#8b4513", "#d4a574", "#a0826d"],
        borderWidth: 0,
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: theme === "dark" ? "#dcc9b3" : "#5d4a37",
          font: { size: 10 },
        },
      },
    },
    cutout: "60%",
  };

  return (
    <DashboardWrapper theme={theme}>
      <HeaderSection>
        <DashboardTitle theme={theme}>Dashboard Overview</DashboardTitle>
        <DashboardSubtitle theme={theme}>
          Track your daily progress and productivity stats
        </DashboardSubtitle>
      </HeaderSection>

      <MainGrid>
        <ChartCard theme={theme}>
          <h3
            style={{
              marginBottom: "1rem",
              color: theme === "dark" ? "#f5e6d3" : "#3d2817",
            }}
          >
            Task Distribution
          </h3>
          <ChartContainer>
            <Doughnut data={distributionChartData} options={chartOptions} />
          </ChartContainer>
        </ChartCard>

        <DailySummaryCard theme={theme}>
          <SummaryHeader>📅 Daily Summary</SummaryHeader>
          <SummaryStats>
            <SummaryItem theme={theme}>
              ✅ Completed: {tasksCompletedToday}
            </SummaryItem>
            <SummaryItem theme={theme}>
              ⏳ Pending: {pendingTasks}
            </SummaryItem>
            <SummaryItem theme={theme}>
              🚨 Overdue: {overdueTasks}
            </SummaryItem>
            <SummaryItem theme={theme}>
              📈 Completion: {completionRate}%
            </SummaryItem>
          </SummaryStats>
          <SummaryMessage theme={theme}>{getMotivation()}</SummaryMessage>
        </DailySummaryCard>
      </MainGrid>
    </DashboardWrapper>
  );
};

export default Dashboard;
