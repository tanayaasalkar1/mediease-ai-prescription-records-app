
import React, { useState, useEffect } from "react";
import "./PatientPopup.css";
import axiosClient from "../../utils/axiosClient";
import { toast } from "react-toastify";

const PatientPopup = ({
  patient,
  onClose,
  onUpdate,
  demoMode = false
}) => {
  const [formData, setFormData] = useState(patient);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setFormData({ ...patient });
    setIsEditing(false);
  }, [patient]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle edit and save
  const handleEdit = async () => {

    // Save changes
    if (isEditing) {

      // Demo mode: Update local state only
      if (demoMode) {
        onUpdate(formData);
        toast.success("Demo patient updated successfully");
        onClose();
        setIsEditing(false);
        return;
      }

      // Normal backend mode
      try {
        const res = await axiosClient.put(
          `/api/patients/update-patient/${formData._id}`,
          formData
        );

        if (res.data.success) {
          onUpdate(res.data.data);
          toast.success("Updated successfully");
          onClose();
        } else {
          toast.error(res.data.message || "Update failed");
        }
      } catch (error) {
        console.error("Update Error:", error);
        toast.error("Update failed");
      }

    } else {
      // Enable editing
      setIsEditing(true);
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-content">

        <h3>Patient Details</h3>
        <hr />

        {isEditing ? (
          <>
            <label><b>Name:</b></label>
            <input
              type="text"
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
            />

            <label><b>Age:</b></label>
            <input
              type="number"
              name="age"
              value={formData.age || ""}
              onChange={handleChange}
            />

            <label><b>Gender:</b></label>
            <input
              type="text"
              name="gender"
              value={formData.gender || ""}
              onChange={handleChange}
            />

            <label><b>Contact No.:</b></label>
            <input
              type="text"
              name="contact_no"
              value={formData.contact_no || ""}
              onChange={handleChange}
            />

            <label><b>Disease:</b></label>
            <input
              type="text"
              name="disease"
              value={formData.disease || ""}
              onChange={handleChange}
            />
          </>
        ) : (
          <>
            <p><b>Name:</b> {formData.name}</p>
            <p><b>Age:</b> {formData.age}</p>
            <p><b>Gender:</b> {formData.gender}</p>
            <p><b>Contact No.:</b> {formData.contact_no}</p>
            <p><b>Disease:</b> {formData.disease}</p>
          </>
        )}

        {demoMode && (
          <p style={{
            fontSize: "12px",
            color: "#238636",
            marginTop: "10px"
          }}>
            Demo mode: Changes are temporary and won't be saved to a database.
          </p>
        )}

        <div className="btn-container">

          <button onClick={handleEdit}>
            {isEditing ? "Save" : "Edit"}
          </button>

          <button onClick={onClose}>
            Close
          </button>

        </div>
      </div>
    </div>
  );
};

export default PatientPopup;
