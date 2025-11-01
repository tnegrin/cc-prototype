import { Routes, Route } from 'react-router';

import Dashboard from './Dashboard';
import ApplicationForm from './ApplicationForm';
import ApplicationsList from './ApplicationsList';

function OutreachRoutes () {
  return (
    <Routes>
      <Route path='apply' element={<ApplicationForm />} />
      <Route path='applications' element={<ApplicationsList />} />
      <Route path='' element={<Dashboard />} />
    </Routes>
  );
}

export default OutreachRoutes;

