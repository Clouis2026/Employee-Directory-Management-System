import { useEffect, useState } from "react";
import API from "../services/api";

function EmployeeForm({
  onEmployeeAdded,
  employeeToEdit,
  onEmployeeUpdated
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    employeeId: "",
    department: "",
    jobTitle: "",
    email: "",
    phoneNumber: "",
    status: "Active"
  });

  useEffect(() => {
    if (employeeToEdit) {
      setFormData({
        fullName: employeeToEdit.fullName,
        employeeId: employeeToEdit.employeeId,
        department: employeeToEdit.department,
        jobTitle: employeeToEdit.jobTitle,
        email: employeeToEdit.email,
        phoneNumber: employeeToEdit.phoneNumber,
        status: employeeToEdit.status
      });
    }
  }, [employeeToEdit]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      if (employeeToEdit) {
        const response = await API.put(
          `/employees/${employeeToEdit._id}`,
          formData
        );

        onEmployeeUpdated(response.data);

        alert("Employee updated successfully");
      } else {
        const response = await API.post(
          "/employees",
          formData
        );

        onEmployeeAdded(response.data);

        alert("Employee added successfully");
      }

      setFormData({
        fullName: "",
        employeeId: "",
        department: "",
        jobTitle: "",
        email: "",
        phoneNumber: "",
        status: "Active"
      });
    } catch (error) {
      console.error("Error saving employee:", error);
      alert("Error saving employee");
    }
  };

  return (
    <div className="form-container">
      <h2>
        {employeeToEdit
          ? "Edit Employee"
          : "Add New Employee"}
      </h2>

      <form
        className="employee-form"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="employeeId"
          placeholder="Employee ID"
          value={formData.employeeId}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="jobTitle"
          placeholder="Job Title"
          value={formData.jobTitle}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phoneNumber"
          placeholder="Phone Number"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit">
          {employeeToEdit
            ? "Update Employee"
            : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;