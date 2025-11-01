import { Link, useLocation } from 'react-router';
import { Group, Button } from '@mantine/core';

function OutreachNavigation () {
  const location = useLocation();
  const isOnApplyPage = location.pathname === '/outreach/apply';
  const isOnApplicationsPage = location.pathname === '/outreach/applications';
  const isOnDashboard = location.pathname === '/outreach';
  const isOnOutreachRoute = location.pathname.startsWith('/outreach');

  // Only show navigation on outreach routes
  if (!isOnOutreachRoute) {
    return null;
  }

  return (
    <Group
      justify='center'
      gap='md'
      p='md'
      style={{
        backgroundColor: 'var(--mantine-color-body)',
        borderBottom: '1px solid var(--mantine-color-default-border)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Button
        component={Link}
        to='/outreach'
        variant={isOnDashboard ? 'filled' : 'light'}
      >
        Available Treatment Centers
      </Button>
      <Button
        component={Link}
        to='/outreach/apply'
        variant={isOnApplyPage ? 'filled' : 'light'}
      >
        Submit Application
      </Button>
      <Button
        component={Link}
        to='/outreach/applications'
        variant={isOnApplicationsPage ? 'filled' : 'light'}
      >
        Check Applications
      </Button>
    </Group>
  );
}

export default OutreachNavigation;

