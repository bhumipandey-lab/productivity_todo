import React from 'react';
import { useTodo } from '../../contexts/TodoContext';
import styled from '@emotion/styled';
import { FaSun, FaMoon, FaCoffee } from 'react-icons/fa';

const Nav = styled.nav`
  background: ${props => props.theme === 'dark'
    ? 'linear-gradient(135deg, #2d1f14 0%, #1a1410 100%)'
    : 'linear-gradient(135deg, #8d6e63 0%, #6d4c41 100%)'};
  padding: 0.8rem 1.5rem;
  color: #fff8e1;
  box-shadow: 0 2px 20px rgba(0,0,0,0.2);
  border-bottom: 1px solid ${props => props.theme === 'dark' ? '#4a3228' : '#7d5d4f'};
  position: relative;
`;

const NavContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1300px;
  margin: 0 auto;
`;

const LeftSection = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.8rem;
  border-radius: 10px;
  background: rgba(255, 248, 225, 0.08);
  border: 1px solid rgba(255, 248, 225, 0.15);
`;

const LogoIcon = styled(FaCoffee)`
  color: #fff8e1;
  font-size: 1.1rem;
`;

const LogoText = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #fff8e1;
`;

const TabContainer = styled.div`
  display: flex;
  gap: 0.3rem;
  background: rgba(255, 248, 225, 0.05);
  border-radius: 10px;
  padding: 4px;
`;

const Tab = styled.button`
  padding: 6px 14px;
  border: none;
  background: ${props => props.active ? 'rgba(255, 248, 225, 0.2)' : 'transparent'};
  color: #fff8e1;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.85rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 248, 225, 0.1);
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const IconButton = styled.button`
  background: rgba(255, 248, 225, 0.08);
  border: none;
  color: #fff8e1;
  padding: 6px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.85rem;

  &:hover {
    background: rgba(255, 248, 225, 0.18);
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

const UserName = styled.span`
  font-weight: 500;
  font-size: 0.85rem;
`;

const LogoutButton = styled.button`
  background: transparent;
  color: #fff8e1;
  border: 1px solid rgba(255, 248, 225, 0.3);
  padding: 4px 10px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 248, 225, 0.1);
  }
`;

export default function Navigation({ activeTab, setActiveTab }) {
  const { state, dispatch } = useTodo();

  return (
    <Nav theme={state.theme}>
      <NavContent>
        <LeftSection>
          <LogoSection>
            <LogoIcon />
            <LogoText>BrewTasks</LogoText>
          </LogoSection>

          {state.user && (
            // In your Navigation.js, update the TabContainer section:
<TabContainer>
  <Tab
    active={activeTab === 'dashboard'}
    onClick={() => setActiveTab('dashboard')}
  >
    Dashboard
  </Tab>
  <Tab
    active={activeTab === 'tasks'}
    onClick={() => setActiveTab('tasks')}
  >
    Tasks
  </Tab>
  <Tab
    active={activeTab === 'calendar'}
    onClick={() => setActiveTab('calendar')}
  >
    Calendar
  </Tab>
</TabContainer>
          )}
        </LeftSection>

        {state.user && (
          <RightSection>
            <IconButton
              onClick={() =>
                dispatch({
                  type: 'SET_THEME',
                  payload: state.theme === 'light' ? 'dark' : 'light',
                })
              }
            >
              {state.theme === 'light' ? <FaMoon /> : <FaSun />}
            </IconButton>

            <UserSection>
              <UserName>{state.user.username}</UserName>
              <LogoutButton onClick={() => dispatch({ type: 'SET_USER', payload: null })}>
                Logout
              </LogoutButton>
            </UserSection>
          </RightSection>
        )}
      </NavContent>
    </Nav>
  );
}