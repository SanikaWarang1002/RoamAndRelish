import { Outlet } from "react-router-dom";
import Navbar from "../Global/Navbar";

const UserDashboard = () => {
  return (
    <div>
      <Navbar />
      <div className="p-2">
        <Outlet /> 
      </div>
    </div>
  );
};

export default UserDashboard;