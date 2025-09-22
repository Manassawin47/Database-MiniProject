import { useState , useEffect } from 'react'
import axios from "axios";
import './login_style.css'

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    EmpName: "",
    EmpAddress: "",
    Salary: "",
  });

  const [editingId, setEditingId] = useState(null);


  // Load employees
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employee1");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };


  useEffect(() => {
    fetchEmployees();
  }, []);


  // Handle form change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  // Handle submit (insert or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        // Update
        await axios.put(`http://localhost:5000/employee1/${editingId}`, form);
        alert("Employee updated!");
      } else {
        // Insert
        const res = await axios.post("http://localhost:5000/employee1", form);
        alert(`Employee inserted with ID: ${res.data.EmpId}`);
      }
      setForm({ EmpId: "", EmpName: "", EmpAddress: "", Salary: "" });
      setEditingId(null);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };


  // Handle edit
  const handleEdit = (emp) => {
    setForm({
      EmpName: emp.EmpName,
      EmpAddress: emp.EmpAddress,
      Salary: emp.Salary,
    });
    setEditingId(emp.EmpId);
  };


  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    try {
      await axios.delete(`http://localhost:5000/employee1/${id}`);
      alert("Employee deleted!");
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };


  return (
    <div className="container">
      <h1>Employee Management ReactJS + Oracle</h1>


      {/* Insert Form */}
      <form onSubmit={handleSubmit}>
        <input
          name="EmpName"
          placeholder="EmpName"
          value={form.EmpName}
          onChange={handleChange}
          required
        />
        <input
          name="EmpAddress"
          placeholder="EmpAddress"
          value={form.EmpAddress}
          onChange={handleChange}
        />
        <input
          name="Salary"
          placeholder="Salary"
          value={form.Salary}
          onChange={handleChange}
        />
        <button type="submit">
          {editingId ? "Update Employee" : "Insert Employee"}
        </button>
      </form>


      {/* Employee Table */}
      <table>
        <thead>
          <tr>
            <th>EmpId</th>
            <th>EmpName</th>
            <th>EmpAddress</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp[0]}>
              <td>{emp[0]}</td>
              <td>{emp[1]}</td>
              <td>{emp[2]}</td>
              <td>{emp[3]}</td>
              <td>
                <button
                  className="action-btn edit-btn"
                  onClick={() => handleEdit(emp)}
                >
                  Edit
                </button>
                <button
                  className="action-btn delete-btn"
                  onClick={() => handleDelete(emp.EmpId)}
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


export default App
