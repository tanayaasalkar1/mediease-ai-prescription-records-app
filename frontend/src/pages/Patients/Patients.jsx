
import React from 'react';
import { useLocation } from 'react-router-dom';
import PatientLists from '../../components/PatientLists/PatientLists';

const Patients = () => {
  const location = useLocation();
  const demoMode = location.state?.demoMode === true;

  return (
    <div>
      <PatientLists demoMode={demoMode} />
    </div>
  );
};

export default Patients;
