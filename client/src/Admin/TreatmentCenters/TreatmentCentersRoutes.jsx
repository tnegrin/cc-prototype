import { Routes, Route } from 'react-router';

import CreateTreatmentCenter from './CreateTreatmentCenter';
import TreatmentCentersList from './TreatmentCentersList';

function TreatmentCentersRoutes () {
  return (
    <Routes>
      <Route path='new' element={<CreateTreatmentCenter />} />
      <Route path='' element={<TreatmentCentersList />} />
    </Routes>
  );
}

export default TreatmentCentersRoutes;

