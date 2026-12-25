import React, { useState, useEffect } from "react";
import "./PatientLists.css";
import { FiEye, FiEdit, FiTrash } from "react-icons/fi";
import axiosClient from "../../utils/axiosClient";
import PatientPopup from "../PatientPopup/PatientPopup";
import PrescriptionPopup from "../PrescriptionPopup/PrescriptionPopup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Fictional demo records
const demoPatients = [
  { _id: "demo1", name: "Aarav Sharma", age: 32, gender: "Male", contact_no: "9000000001", disease: "Hypertension" },
  { _id: "demo2", name: "Priya Patel", age: 27, gender: "Female", contact_no: "9000000002", disease: "Migraine" },
  { _id: "demo3", name: "Rahul Verma", age: 45, gender: "Male", contact_no: "9000000003", disease: "Type 2 Diabetes" },
  { _id: "demo4", name: "Sneha Joshi", age: 36, gender: "Female", contact_no: "9000000004", disease: "Thyroid Disorder" },
  { _id: "demo5", name: "Rohan Mehta", age: 51, gender: "Male", contact_no: "9000000005", disease: "Arthritis" },
];

const PatientLists = ({ demoMode = false }) => {
  const [patients, setPatients] = useState([]);
  const [viewPatient, setViewPatient] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showPrescription, setShowPrescription] = useState(false);

  const fetchPatients = async () => {
    if (demoMode) {
      setPatients(demoPatients);
      return;
    }

    try {
      const res = await axiosClient.get("/api/patients/get-patients");

      if (res.data.success) {
        setPatients(res.data.data || []);
      } else {
        toast.error(res.data.message);
        setPatients([]);
      }
    } catch (error) {
      console.error("Axios Error:", error);
      toast.error("Failed to load patients");
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [demoMode]);

  const handleView = (patient) => setViewPatient(patient);
  const closeView = () => setViewPatient(null);

  // Replace the edited patient in the list
  const handleUpdate = (updatedPatient) => {
    setPatients((prev) =>
      prev.map((p) => (p._id === updatedPatient._id ? updatedPatient : p))
    );
  };

  const openPrescription = (patient) => {
    if (demoMode) {
      toast.info("Prescription feature requires the backend server.");
      return;
    }

    setSelectedPatient(patient);
    setShowPrescription(true);
  };

  const closePrescription = () => setShowPrescription(false);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    if (demoMode) {
      setPatients((prev) => prev.filter((p) => p._id !== id));
      toast.success("Demo patient removed");
      return;
    }

    try {
      await axiosClient.delete(`/api/patients/delete-patient/${id}`);
      setPatients((prev) => prev.filter((p) => p._id !== id));
      toast.success("Patient deleted successfully");
    } catch (error) {
      toast.error("Failed to delete patient");
    }
  };

  return (
    <div className="patients-page">
      <header className="patients-header">
        <div>
          <h1>All Patients</h1>
          {demoMode && <small>Demo mode: sample data</small>}
        </div>
        <p className="patients-count">
          <strong>{patients.length}</strong> total
        </p>
      </header>

      {patients.length === 0 ? (
        <p className="patients-empty">No patients found.</p>
      ) : (
        <ul className="patients-list">
          {patients.map((patient) => (
            <li key={patient._id} className="patient-row">
              <span className="patient-initial" aria-hidden="true">
                {patient.name?.charAt(0)}
              </span>

              <div className="patient-info">
                <strong>{patient.name}</strong>
                <small>
                  {patient.age} yrs, {patient.gender}, {patient.contact_no}
                </small>
              </div>

              <span className="patient-disease">{patient.disease}</span>

              <div className="patient-actions">
                <button type="button" onClick={() => handleView(patient)}>
                  <FiEye /> View
                </button>
                <button type="button" onClick={() => openPrescription(patient)}>
                  <FiEdit /> Prescription
                </button>
                <button type="button" className="delete" onClick={() => handleDelete(patient._id)}>
                  <FiTrash /> Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {viewPatient && (
        <PatientPopup
          patient={viewPatient}
          onClose={closeView}
          onUpdate={handleUpdate}
          demoMode={demoMode}
        />
      )}

      {showPrescription && (
        <PrescriptionPopup patient={selectedPatient} onClose={closePrescription} />
      )}

      <ToastContainer />
    </div>
  );
};

export default PatientLists;