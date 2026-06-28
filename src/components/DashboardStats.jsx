import "../styles/DashboardStats.css";

function DashboardStats({ users }) {

    const totalUsers = users.length;

    const itUsers = users.filter(
        user => user.department === "IT"
    ).length;

    const hrUsers = users.filter(
        user => user.department === "HR"
    ).length;

    const financeUsers = users.filter(
        user => user.department === "Finance"
    ).length;

    return (

        <div className="stats-container">

            <div className="stat-card">
                <h3>Total Users</h3>
                <h2>{totalUsers}</h2>
            </div>

            <div className="stat-card">
                <h3>IT</h3>
                <h2>{itUsers}</h2>
            </div>

            <div className="stat-card">
                <h3>HR</h3>
                <h2>{hrUsers}</h2>
            </div>

            <div className="stat-card">
                <h3>Finance</h3>
                <h2>{financeUsers}</h2>
            </div>

        </div>

    );
}

export default DashboardStats;