import { useEffect, useState } from "react";
import API from "../services/api";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

function EmployeeDirectory() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  const [sortOption, setSortOption] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [darkMode, setDarkMode] = useState(false);

  const employeesPerPage = 5;

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await API.get("/employees");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const handleEmployeeAdded = (newEmployee) => {
    setEmployees((previousEmployees) => [
      ...previousEmployees,
      newEmployee
    ]);
  };

  const handleEmployeeUpdated = (updatedEmployee) => {
    setEmployees((previousEmployees) =>
      previousEmployees.map((employee) =>
        employee._id === updatedEmployee._id
          ? updatedEmployee
          : employee
      )
    );

    setEmployeeToEdit(null);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await API.delete(`/employees/${id}`);

      setEmployees((previousEmployees) =>
        previousEmployees.filter(
          (employee) => employee._id !== id
        )
      );

      alert("Employee deleted successfully");
    } catch (error) {
      console.error("Error deleting employee:", error);
      alert("Error deleting employee");
    }
  };

  const exportToCSV = () => {
    const headers = [
      "Full Name",
      "Employee ID",
      "Department",
      "Job Title",
      "Email",
      "Phone Number",
      "Status"
    ];

    const rows = employees.map((employee) => [
      employee.fullName,
      employee.employeeId,
      employee.department,
      employee.jobTitle,
      employee.email,
      employee.phoneNumber,
      employee.status
    ]);

    const csvContent = [
      headers,
      ...rows
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob(
      [csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute(
      "download",
      "employee-list.csv"
    );

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/login";
  };

  const departments = [
    ...new Set(
      employees.map((employee) => employee.department)
    )
  ];

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const totalDepartments = departments.length;

  const filteredEmployees = employees.filter((employee) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      employee.fullName.toLowerCase().includes(search) ||
      employee.employeeId.toLowerCase().includes(search) ||
      employee.department.toLowerCase().includes(search) ||
      employee.jobTitle.toLowerCase().includes(search) ||
      employee.email.toLowerCase().includes(search);

    const matchesDepartment =
      selectedDepartment === "" ||
      employee.department === selectedDepartment;

    return matchesSearch && matchesDepartment;
  });

  const sortedEmployees = [...filteredEmployees].sort(
    (a, b) => {
      if (sortOption === "name-asc") {
        return a.fullName.localeCompare(b.fullName);
      }

      if (sortOption === "name-desc") {
        return b.fullName.localeCompare(a.fullName);
      }

      if (sortOption === "department-asc") {
        return a.department.localeCompare(b.department);
      }

      if (sortOption === "department-desc") {
        return b.department.localeCompare(a.department);
      }

      return 0;
    }
  );

  const indexOfLastEmployee =
    currentPage * employeesPerPage;

  const indexOfFirstEmployee =
    indexOfLastEmployee - employeesPerPage;

  const currentEmployees = sortedEmployees.slice(
    indexOfFirstEmployee,
    indexOfLastEmployee
  );

  const totalPages = Math.ceil(
    sortedEmployees.length / employeesPerPage
  );

  return (
    <div
      className={
        darkMode
          ? "app-container dark-mode"
          : "app-container"
      }
    >
      <div className="top-buttons">
        <button
          className="dark-mode-button"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode
            ? "☀️ Light Mode"
            : "🌙 Dark Mode"}
        </button>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <h1>Employee Directory Management System</h1>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Employees</h3>
          <p>{totalEmployees}</p>
        </div>

        <div className="stat-card">
          <h3>Active Employees</h3>
          <p>{activeEmployees}</p>
        </div>

        <div className="stat-card">
          <h3>Inactive Employees</h3>
          <p>{inactiveEmployees}</p>
        </div>

        <div className="stat-card">
          <h3>Departments</h3>
          <p>{totalDepartments}</p>
        </div>
      </div>

      <EmployeeForm
        onEmployeeAdded={handleEmployeeAdded}
        employeeToEdit={employeeToEdit}
        onEmployeeUpdated={handleEmployeeUpdated}
      />

      <h2>Employee List</h2>

      <button
        className="export-button"
        onClick={exportToCSV}
      >
        Export to CSV
      </button>

      <div className="search-controls">
        <input
          type="text"
          placeholder="Search employees..."
          value={searchTerm}
          onChange={(event) => {
            setSearchTerm(event.target.value);
            setCurrentPage(1);
          }}
        />

        <select
          value={selectedDepartment}
          onChange={(event) => {
            setSelectedDepartment(event.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">
            All Departments
          </option>

          {departments.map((department) => (
            <option
              key={department}
              value={department}
            >
              {department}
            </option>
          ))}
        </select>

        <select
          value={sortOption}
          onChange={(event) =>
            setSortOption(event.target.value)
          }
        >
          <option value="">
            Sort By
          </option>

          <option value="name-asc">
            Name A-Z
          </option>

          <option value="name-desc">
            Name Z-A
          </option>

          <option value="department-asc">
            Department A-Z
          </option>

          <option value="department-desc">
            Department Z-A
          </option>
        </select>
      </div>

      {currentEmployees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <>
          <EmployeeTable
            employees={currentEmployees}
            onEdit={setEmployeeToEdit}
            onDelete={handleDelete}
          />

          <div className="pagination">
            <button
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
              disabled={
                currentPage === totalPages
              }
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default EmployeeDirectory;