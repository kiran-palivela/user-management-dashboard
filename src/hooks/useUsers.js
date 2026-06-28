import { useState, useEffect } from "react";
import { getUsers } from "../api/userService";

const useUsers = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        fetchUsers();

    }, []);

    const fetchUsers = async () => {

        try {

            const response = await getUsers();

            const mappedUsers = response.data.map((user) => {

                const names = user.name.split(" ");

                const departments = [
                    "IT",
                    "HR",
                    "Finance",
                    "Sales",
                    "Marketing"
                ];

                return {
                    id: user.id,
                    firstName: names[0] || "",
                    lastName: names.slice(1).join(" "),
                    email: user.email,
                    department: departments[(user.id - 1) % departments.length]
                };

            });

            setUsers(mappedUsers);

        } catch (err) {

            setError("Failed to fetch users.");

        } finally {

            setLoading(false);

        }

    };

    return {

        users,
        loading,
        error

    };

};

export default useUsers;