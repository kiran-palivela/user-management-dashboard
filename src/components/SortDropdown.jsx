import "../styles/SortDropdown.css";

function SortDropdown({ sortOrder, setSortOrder }) {
  return (
    <div className="sort-container">
      <label>Sort By :</label>

      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="">Default</option>
        <option value="asc">First Name (A-Z)</option>
        <option value="desc">First Name (Z-A)</option>
      </select>
    </div>
  );
}

export default SortDropdown;