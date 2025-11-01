import { Suspense } from 'react';
import { Routes, Route, NavLink } from 'react-router';
import '@mantine/core/styles.css';
import { AppShell, Container, Loader, MantineProvider, Anchor, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ModalsProvider } from '@mantine/modals';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useHead } from '@unhead/react';

import './App.css';

import AuthContextProvider from './AuthContextProvider';
import { useAuthContext } from './AuthContext';
import { useStaticContext } from './StaticContext';
import AppRedirects from './AppRedirects';
import AppTheme from './AppTheme';
import Header from './Header';
import Home from './Home';
import Hostels from './Hostels/Hostels';
import Login from './Login';
import InvitesRoutes from './Invites/InvitesRoutes';
import PasswordsRoutes from './Passwords/PasswordsRoutes';
import Register from './Register';
import UsersRoutes from './Users/UsersRoutes';
import OutreachRoutes from './Outreach/OutreachRoutes';
import ProviderRoutes from './Provider/ProviderRoutes';
import AdminRoutes from './Admin/AdminRoutes';
import NotFound from './NotFound';

const queryClient = new QueryClient();

function AppContent () {
  const [opened, { close, toggle }] = useDisclosure();
  const staticContext = useStaticContext();
  const { user } = useAuthContext();
  useHead({
    titleTemplate: `%s - ${staticContext?.env?.VITE_SITE_TITLE ?? ''}`
  });

  return (
    <AppShell
              header={{ height: 60 }}
              navbar={{ width: 300, breakpoint: 'sm', collapsed: { desktop: true, mobile: !opened } }}
              padding='md'
            >
              <AppShell.Header>
                <Header opened={opened} close={close} toggle={toggle} />
              </AppShell.Header>
              <AppShell.Navbar p='md'>
                <Stack gap='xs'>
                  <Anchor component={NavLink} to='/' onClick={close}>Home</Anchor>
                  <Anchor component={NavLink} to='/outreach' onClick={close}>Outreach</Anchor>
                  <Anchor component={NavLink} to='/provider' onClick={close}>Provider</Anchor>
                  <Anchor component={NavLink} to='/admin' onClick={close}>Admin</Anchor>
                </Stack>
              </AppShell.Navbar>
              <AppShell.Main px={0}>
                <Routes>
                  <Route
                    path='*'
                    element={
                      <AppRedirects>
                        <Routes>
                          <Route path='/' element={<Home />} />
                          <Route path='/hostels' element={<Hostels />} />
                          <Route path='/login' element={<Login />} />
                          <Route path='/passwords/*' element={<PasswordsRoutes />} />
                          <Route path='/invites/*' element={<InvitesRoutes />} />
                          {staticContext?.env?.VITE_FEATURE_REGISTRATION === 'true' && <Route path='/register' element={<Register />} />}
                          <Route path='/account/*' element={<UsersRoutes />} />
                          <Route path='/outreach/*' element={<OutreachRoutes />} />
                          <Route path='/provider/*' element={<ProviderRoutes />} />
                          <Route path='/admin/*' element={<AdminRoutes />} />
                          <Route path='*' element={<NotFound />} />
                        </Routes>
                      </AppRedirects>
                    }
                  />
                </Routes>
              </AppShell.Main>
    </AppShell>
  );
}

function App () {
  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider theme={AppTheme}>
        <ModalsProvider>
          <AuthContextProvider>
            <AppContent />
          </AuthContextProvider>
        </ModalsProvider>
      </MantineProvider>
    </QueryClientProvider>
  );
}

export default App;
