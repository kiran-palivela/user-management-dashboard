import "../styles/FilterDropdown.css";

function FilterDropdown({ departmentFilter, setDepartmentFilter }) {
  return (
    <div className="filter-container">
      <label>Department:</label>

      <select
        value={departmentFilter}
        onChange={(e) => setDepartmentFilter(e.target.value)}
      >
        <option value="">All</option>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
        <option value="Sales">Sales</option>
        <option value="Marketing">Marketing</option>
      </select>
    </div>
  );
}

export default FilterDropdown;