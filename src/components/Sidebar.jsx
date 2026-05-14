import { MdDashboard } from "react-icons/md";
import { FaUserGraduate, FaChartPie, FaCog } from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <h2>NeoCampus</h2>
      </div>

      <ul className="menu">
        <li className="active">
          <MdDashboard /> Dashboard
        </li>

        <li>
          <FaUserGraduate /> Étudiants
        </li>

        <li>
          <FaChartPie /> Analytics
        </li>

        <li>
          <FaCog /> Paramètres
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;