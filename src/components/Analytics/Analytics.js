import React from 'react';
import { useTodo } from '../../contexts/TodoContext';
import styled from '@emotion/styled';
import { Line, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const AnalyticsContainer = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #2d1f14 0%, #221812 100%)' 
    : 'linear-gradient(135deg, #ffffff 0%, #f9f5f0 100%)'};
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
    : '0 4px 12px rgba(111, 78, 55, 0.1)'};
  border: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#e8dcc8'};
`;

const HeaderSection = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
`;

const AnalyticsTitle = styled.h2`
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const AnalyticsSubtitle = styled.p`
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  font-size: 0.9rem;
  opacity: 0.8;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StatItem = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #1a1410 0%, #221812 100%)' 
    : 'linear-gradient(135deg, #ffffff 0%, #f9f5f0 100%)'};
  padding: 1.25rem;
  border-radius: 8px;
  text-align: center;
  border: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 2px 8px rgba(0, 0, 0, 0.2)' 
    : '0 2px 8px rgba(111, 78, 55, 0.08)'};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme === 'dark' 
      ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
      : '0 4px 12px rgba(111, 78, 55, 0.12)'};
  }
`;

const StatValue = styled.div`
  font-size: 1.75rem;
  font-weight: 700;
  color: ${props => props.color};
  margin-bottom: 0.25rem;
`;

const StatLabel = styled.div`
  font-size: 0.8rem;
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  opacity: 0.8;
`;

const ChartsSection = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const ChartCard = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #1a1410 0%, #221812 100%)' 
    : 'linear-gradient(135deg, #ffffff 0%, #f9f5f0 100%)'};
  padding: 1.25rem;
  border-radius: 8px;
  border: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 2px 8px rgba(0, 0, 0, 0.2)' 
    : '0 2px 8px rgba(111, 78, 55, 0.08)'};
`;

const ChartHeader = styled.div`
  margin-bottom: 1rem;
`;

const ChartTitle = styled.h3`
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const ChartDescription = styled.p`
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#8b6f47'};
  font-size: 0.8rem;
  opacity: 0.8;
`;

const InsightsSection = styled.div`
  background: ${props => props.theme === 'dark' 
    ? 'linear-gradient(135deg, #1a1410 0%, #221812 100%)' 
    : 'linear-gradient(135deg, #ffffff 0%, #f9f5f0 100%)'};
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid ${props => props.theme === 'dark' ? '#3d2817' : '#e8dcc8'};
  box-shadow: ${props => props.theme === 'dark' 
    ? '0 2px 8px rgba(0, 0, 0, 0.2)' 
    : '0 2px 8px rgba(111, 78, 55, 0.08)'};
  text-align: center;
`;

const InsightsTitle = styled.h3`
  color: ${props => props.theme === 'dark' ? '#f5e6d3' : '#3d2817'};
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const InsightsText = styled.p`
  color: ${props => props.theme === 'dark' ? '#c9a882' : '#5d4a37'};
  font-size: 0.85rem;
  line-height: 1.5;
  font-weight: 500;
`;

const Analytics = () => {
  const { state } = useTodo();
  const { tasks, theme } = state;

  // Calculate various statistics
  const completedTasks = tasks.filter(task => task.completed);
  const pendingTasks = tasks.filter(task => !task.completed);

  const averageCompletionTime = completedTasks.length > 0
    ? completedTasks.reduce((acc, task) => {
        const created = new Date(task.createdAt);
        const completed = new Date(task.completedAt);
        return acc + (completed - created) / (1000 * 60 * 60 * 24); // in days
      }, 0) / completedTasks.length
    : 0;

  const tasksByDay = tasks.reduce((acc, task) => {
    const day = new Date(task.createdAt).toLocaleDateString();
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});

  // Calculate category distribution
  const categoryDistribution = tasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});

  // Coffee-themed colors
  const coffeeColors = {
    primary: '#d4a574',
    secondary: '#8b6f47',
    accent: '#6f4e37',
    dark: '#8b4513',
    light: '#c9a882'
  };

  // Chart data for task creation trend
  const trendChartData = {
    labels: Object.keys(tasksByDay).slice(-7), // Last 7 days
    datasets: [
      {
        label: 'Tasks Created',
        data: Object.values(tasksByDay).slice(-7),
        borderColor: coffeeColors.primary,
        backgroundColor: `${coffeeColors.primary}20`,
        tension: 0.4,
        fill: true,
        borderWidth: 2
      }
    ]
  };

  // Chart data for category distribution
  const categoryChartData = {
    labels: ['🚨 Urgent & Important', '⭐ Important', '⚡ Urgent', '💤 Not Urgent'],
    datasets: [
      {
        data: [
          categoryDistribution['important-urgent'] || 0,
          categoryDistribution['important-not-urgent'] || 0,
          categoryDistribution['urgent-not-important'] || 0,
          categoryDistribution['not-important-not-urgent'] || 0
        ],
        backgroundColor: [
          '#8b4513',
          '#6f4e37',
          '#d4a574',
          '#8b6f47'
        ],
        borderWidth: 0,
        borderRadius: 4,
        spacing: 2
      }
    ]
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: theme === 'dark' ? '#dcc9b3' : '#5d4a37',
          font: {
            size: 11,
            family: 'system-ui, -apple-system, sans-serif',
            weight: '600'
          },
          padding: 15,
          usePointStyle: true,
        }
      },
      tooltip: {
        backgroundColor: theme === 'dark' ? '#2d1f14' : '#ffffff',
        titleColor: theme === 'dark' ? '#f5e6d3' : '#3d2817',
        bodyColor: theme === 'dark' ? '#dcc9b3' : '#5d4a37',
        borderColor: theme === 'dark' ? '#4a3228' : '#e8dcc8',
        borderWidth: 1,
        cornerRadius: 6,
        displayColors: true,
        padding: 10,
      }
    },
    scales: {
      x: {
        grid: {
          color: theme === 'dark' ? '#3d2817' : '#e8dcc8',
          drawBorder: false
        },
        ticks: {
          color: theme === 'dark' ? '#c9a882' : '#6f4e37',
          font: {
            size: 10,
            weight: '600'
          }
        }
      },
      y: {
        grid: {
          color: theme === 'dark' ? '#3d2817' : '#e8dcc8',
          drawBorder: false
        },
        ticks: {
          color: theme === 'dark' ? '#c9a882' : '#6f4e37',
          font: {
            size: 10,
            weight: '600'
          },
          precision: 0
        },
        beginAtZero: true
      }
    }
  };

  const doughnutOptions = {
    ...chartOptions,
    cutout: '60%'
  };

  // Calculate active streak (simplified)
  const calculateStreak = () => {
    if (tasks.length === 0) return 0;
    
    const today = new Date();
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      return date.toDateString();
    });

    const tasksByDate = tasks.reduce((acc, task) => {
      const date = new Date(task.createdAt).toDateString();
      acc[date] = true;
      return acc;
    }, {});

    let streak = 0;
    for (const day of last7Days) {
      if (tasksByDate[day]) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const activeStreak = calculateStreak();

  // Get most productive category
  const getMostProductiveCategory = () => {
    if (tasks.length === 0) return 'No data';
    
    const categoryCounts = tasks.reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {});

    const maxCategory = Object.keys(categoryCounts).reduce((a, b) => 
      categoryCounts[a] > categoryCounts[b] ? a : b
    );

    const labels = {
      'important-urgent': 'Urgent & Important',
      'important-not-urgent': 'Important',
      'urgent-not-important': 'Urgent',
      'not-important-not-urgent': 'Not Urgent'
    };

    return labels[maxCategory];
  };

  return (
    <AnalyticsContainer theme={theme}>
      <HeaderSection theme={theme}>
        <AnalyticsTitle theme={theme}>Advanced Analytics</AnalyticsTitle>
        <AnalyticsSubtitle theme={theme}>
          Track your productivity patterns and performance insights
        </AnalyticsSubtitle>
      </HeaderSection>

      <StatsGrid>
        <StatItem theme={theme}>
          <StatValue color={coffeeColors.primary}>
            {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%
          </StatValue>
          <StatLabel theme={theme}>Productivity Rate</StatLabel>
        </StatItem>

        <StatItem theme={theme}>
          <StatValue color={coffeeColors.secondary}>
            {averageCompletionTime.toFixed(1)} days
          </StatValue>
          <StatLabel theme={theme}>Avg. Completion Time</StatLabel>
        </StatItem>

        <StatItem theme={theme}>
          <StatValue color={coffeeColors.accent}>
            {tasks.length}
          </StatValue>
          <StatLabel theme={theme}>Total Tasks</StatLabel>
        </StatItem>

        <StatItem theme={theme}>
          <StatValue color={coffeeColors.dark}>
            {activeStreak} days
          </StatValue>
          <StatLabel theme={theme}>Active Streak</StatLabel>
        </StatItem>
      </StatsGrid>

      <ChartsSection>
        <ChartCard theme={theme}>
          <ChartHeader theme={theme}>
            <ChartTitle theme={theme}>Task Creation Trend</ChartTitle>
            <ChartDescription theme={theme}>
              Number of tasks created over the last 7 days
            </ChartDescription>
          </ChartHeader>
          <div style={{ height: '250px' }}>
            <Line data={trendChartData} options={chartOptions} />
          </div>
        </ChartCard>

        <ChartCard theme={theme}>
          <ChartHeader theme={theme}>
            <ChartTitle theme={theme}>Task Distribution</ChartTitle>
            <ChartDescription theme={theme}>
              Breakdown by priority categories
            </ChartDescription>
          </ChartHeader>
          <div style={{ height: '250px' }}>
            <Doughnut data={categoryChartData} options={doughnutOptions} />
          </div>
        </ChartCard>
      </ChartsSection>

      <InsightsSection theme={theme}>
        <InsightsTitle theme={theme}>Performance Insights</InsightsTitle>
        <InsightsText theme={theme}>
          {completedTasks.length === 0 
            ? "Start completing tasks to unlock detailed performance insights and patterns!"
            : `You're most productive with ${getMostProductiveCategory().toLowerCase()} tasks. ` +
              `Maintain your ${activeStreak}-day streak and focus on completing pending tasks to boost your productivity score.`
          }
        </InsightsText>
      </InsightsSection>
    </AnalyticsContainer>
  );
};

export default Analytics;