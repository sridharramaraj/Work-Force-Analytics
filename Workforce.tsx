const Workforce = () => {
  const employees = [
    {
      id: "EMP001",
      name: "John",
      department: "Engineering",
      status: "Active",
    },
    {
      id: "EMP002",
      name: "David",
      department: "HR",
      status: "Active",
    },
    {
      id: "EMP003",
      name: "Sarah",
      department: "Finance",
      status: "On Leave",
    },
    {
      id: "EMP004",
      name: "Emma",
      department: "Marketing",
      status: "Active",
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>👥 Workforce Management</h1>
        <p>Manage employees across departments and locations</p>
      </div>

      <div className="workforce-stats">
        <div className="mini-card">
          <h3>Total Employees</h3>
          <h2>1250</h2>
        </div>

        <div className="mini-card">
          <h3>Departments</h3>
          <h2>18</h2>
        </div>

        <div className="mini-card">
          <h3>Active</h3>
          <h2>1198</h2>
        </div>

        <div className="mini-card">
          <h3>On Leave</h3>
          <h2>52</h2>
        </div>
      </div>

      <div className="table-card">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>
                  <span
                    className={
                      emp.status === "Active"
                        ? "status-active"
                        : "status-leave"
                    }
                  >
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Workforce;