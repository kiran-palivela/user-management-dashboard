import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import FilterDropdown from "./FilterDropdown";
import "../styles/Toolbar.css";

function Toolbar({
  searchTerm,
  setSearchTerm,
  sortOrder,
  setSortOrder,
  departmentFilter,
  setDepartmentFilter,
  onAddUser,
}) {
  return (
    <div className="toolbar">

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <SortDropdown
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      <FilterDropdown
        departmentFilter={departmentFilter}
        setDepartmentFilter={setDepartmentFilter}
      />

      <button
        className="add-user-btn"
        onClick={onAddUser}
      >
        + Add User
      </button>

    </div>
  );
}

export default Toolbar;