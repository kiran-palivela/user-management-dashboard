import { useState, useEffect } from "react";

import Header from "./components/Header";
import UserTable from "./components/UserTable";
import useUsers from "./hooks/useUsers";
import Pagination from "./components/Pagination";
import Toolbar from "./components/Toolbar";
import AddUserModal from "./components/AddUserModal";
import DashboardStats from "./components/DashboardStats";
import Footer from "./components/Footer";

function App() {
  const { users, loading, error } = useUsers();

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [userList, setUserList] = useState([]);

  const usersPerPage = 5;

  useEffect(() => {
    setUserList(users);
  }, [users]);

  // RESET PAGE when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortOrder, departmentFilter]);

  const handleSaveUser = (userData) => {
    if (editingUser) {
      setUserList((prev) =>
        prev.map((user) =>
          user.id === editingUser.id
            ? { ...userData, id: editingUser.id }
            : user
        )
      );
    } else {
      setUserList((prev) => [
        ...prev,
        {
          ...userData,
          id: Date.now(), // FIXED ID GENERATION
        },
      ]);
    }

    setEditingUser(null);
    setIsModalOpen(false);
  };

  const handleEditClick = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    setUserList((prev) => prev.filter((user) => user.id !== id));
  };

  const filteredUsers = userList.filter((user) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      user.firstName.toLowerCase().includes(search) ||
      user.lastName.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search);

    const matchesDepartment =
      departmentFilter === "" || user.department === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  const sortedUsers = [...filteredUsers];

  if (sortOrder === "asc") {
    sortedUsers.sort((a, b) =>
      a.firstName.localeCompare(b.firstName)
    );
  }

  if (sortOrder === "desc") {
    sortedUsers.sort((a, b) =>
      b.firstName.localeCompare(a.firstName)
    );
  }

  const totalPages = Math.ceil(sortedUsers.length / usersPerPage);

  const startIndex = (currentPage - 1) * usersPerPage;

  const paginatedUsers = sortedUsers.slice(
    startIndex,
    startIndex + usersPerPage
  );

  return (
    <div>
      <Header />

      <DashboardStats users={userList} />

      <Toolbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        departmentFilter={departmentFilter}
        setDepartmentFilter={setDepartmentFilter}
        onAddUser={() => setIsModalOpen(true)}
      />

      {loading && (
        <div style={{ textAlign: "center", padding: "40px" }}>
          ⏳ Loading Users...
        </div>
      )}

      {error && (
        <div style={{ textAlign: "center", color: "red" }}>
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <UserTable
            users={paginatedUsers}
            onEdit={handleEditClick}
            onDelete={handleDeleteUser}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}

      <AddUserModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingUser(null);
        }}
        onSave={handleSaveUser}
        editingUser={editingUser}
      />

      <Footer />
    </div>
  );
}

export default App;