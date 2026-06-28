import { useState, useEffect } from "react";
import "../styles/AddUserModal.css";


function AddUserModal({
    isOpen,
    onClose,
    onSave,
    editingUser
}) {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        department: "IT"
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (editingUser) {
            setFormData(editingUser);
        } else {
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                department: "IT"
            });
        }
    }, [editingUser]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const validateForm = () => {

        let newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First Name is required";
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last Name is required";
        }

        if (!formData.email.trim()) {

            newErrors.email = "Email is required";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {

            newErrors.email = "Invalid Email";

        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

   };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) return;

        onSave(formData);

        setErrors({});

        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            department: "IT"
        });

    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">

            <div className="modal">

                <h2>{editingUser ? "Edit User" : "Add New User"}</h2>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>First Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                        />
                        {errors.firstName && (
                            <p className="error">
                                {errors.firstName}
                            </p>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Last Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                        />
                        {errors.lastName && (
                            <p className="error">
                                {errors.lastName}
                            </p>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                        {errors.email && (
                            <p className="error">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Department</label>

                        <select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                        >

                            <option>IT</option>
                            <option>HR</option>
                            <option>Finance</option>
                            <option>Sales</option>
                            <option>Marketing</option>

                        </select>

                    </div>

                    <div className="button-group">

                        <button type="submit">
                            {editingUser ? "Update" : "Save"}
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddUserModal;