import { Navigate, Routes, Route } from 'react-router';

import AdminInvitesRoutes from './Invites/AdminInvitesRoutes';
import AdminUsersRoutes from './Users/AdminUsersRoutes';
import TreatmentCentersRoutes from './TreatmentCenters/TreatmentCentersRoutes';

function AdminRoutes () {
  return (
    <Routes>
      <Route path='invites/*' element={<AdminInvitesRoutes />} />
      <Route path='users/*' element={<AdminUsersRoutes />} />
      <Route path='treatment-centers/*' element={<TreatmentCentersRoutes />} />
      <Route path='' element={<Navigate to='treatment-centers' />} />
    </Routes>
  );
}

export default AdminRoutes;
