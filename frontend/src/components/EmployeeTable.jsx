function EmployeeTable({
  employees,
  onEdit,
  onDelete
}) {
  return (
    <div className="table-container">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Employee ID</th>
            <th>Department</th>
            <th>Job Title</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td>{employee.fullName}</td>
              <td>{employee.employeeId}</td>
              <td>{employee.department}</td>
              <td>{employee.jobTitle}</td>
              <td>{employee.email}</td>
              <td>{employee.phoneNumber}</td>
              <td>{employee.status}</td>

              <td>
                <button
                  className="edit-button"
                  onClick={() => onEdit(employee)}
                >
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => onDelete(employee._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;