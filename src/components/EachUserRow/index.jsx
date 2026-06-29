//import AllDirectoryUsersData from "../../reactContext/AllDirectoryUserData";
import { useState } from "react";
import Userform from "../Userform";

import "./index.css";

const EachUserRow = (props) => {
  const { userDetails } = props;
  const { name, email, department } = userDetails;
  let split_name = name.split(" ");
  const firstName = split_name[0] || "";
  const lastName = split_name.slice(1).join(" ") || "";

  const [showForm, toggleEditFormMethod] = useState(false);

  const showSignForm = () => {
    toggleEditFormMethod(true);
  };
  return (
    <>
      <li className="each-Row">
        <label>{firstName}</label>
        <label>{lastName}</label>
        <label>{email}</label>
        <label>{department}</label>
        <div className="actions-card">
          <button onClick={showSignForm}>Edit</button>
          <button className="delete-button">Delete</button>
        </div>
      </li>
      <div className={showForm ? "show-card" : "hide-card"}>
        <Userform />
      </div>
    </>
  );
};

export default EachUserRow;
