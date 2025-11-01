import { Routes, Route } from 'react-router';

import AdminIndex from './AdminIndex';
import AdminApplicationsList from './Applications/AdminApplicationsList';
import AdminInvitesRoutes from './Invites/AdminInvitesRoutes';
import AdminUsersRoutes from './Users/AdminUsersRoutes';
import TreatmentCentersRoutes from './TreatmentCenters/TreatmentCentersRoutes';

function AdminRoutes () {
  return (
    <Routes>
      <Route path='invites/*' element={<AdminInvitesRoutes />} />
      <Route path='users/*' element={<AdminUsersRoutes />} />
      <Route path='treatment-centers/*' element={<TreatmentCentersRoutes />} />
      <Route path='applications' element={<AdminApplicationsList />} />
      <Route path='' element={<AdminIndex />} />
    </Routes>
  );
}

export default AdminRoutes;
