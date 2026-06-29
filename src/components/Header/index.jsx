//import AllDirectoryUsersData from '../../reactContext'

import { useState } from "react";
import Userform from "../Userform";

import "./index.css";

const Header = () => {
  const [showSignForm, signFormToggle] = useState(true);

  const showForm = () => {
    signFormToggle(false);
  };
  return (
    <div className="user-management-card">
      <div>
        <h1 className="title">User Management Dashboard</h1>
        <p className="total-list-count">10 lists in directory</p>
      </div>
      <button className="add-user-btn" onClick={showForm}>
        ADD User
      </button>

      <div className={showSignForm ? "hide-card" : "show-card"}>
        <Userform />
      </div>
    </div>
  );
};

export default Header;
