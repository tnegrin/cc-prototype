import { Routes, Route } from 'react-router';

import Dashboard from './Dashboard';
import CapacityManagement from './CapacityManagement';

function ProviderRoutes () {
  return (
    <Routes>
      <Route path='capacity' element={<CapacityManagement />} />
      <Route path='' element={<Dashboard />} />
    </Routes>
  );
}

export default ProviderRoutes;

