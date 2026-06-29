import { useState } from "react";
//import { v4 as uuidv4 } from "uuid";

import "./index.css";

const allDepartments = [
  {
    departmentId: "IT",
    departmentName: "IT",
  },
  {
    departmentId: "FINANCE",
    departmentName: "Finance",
  },
  {
    departmentId: "MARKETING",
    departmentName: "Marketing",
  },
  {
    departmentId: "ENGINEERING",
    departmentName: "Engineering",
  },
  {
    departmentId: "SALES",
    departmentName: "Sales",
  },

  {
    departmentId: "SUPPORT",
    departmentName: "Support",
  },
  {
    departmentId: "HR",
    departmentName: "HR",
  },
  {
    departmentId: "OPERATIONS",
    departmentName: "Operations",
  },
];

const Userform = () => {
  const [userDetails, updateDetailsMethod] = useState({
    name: "",
    email: "",
    erroMsg: "",
    selectDepartMent: allDepartments[0].departmentName,
    allUserData: [],
  });

  //modifyName
  const onChangeUsername = (event) => {
    updateDetailsMethod((prevDetails) => ({
      ...prevDetails,
      name: event.target.value,
    }));
  };

  //modifyEmail
  const onChangeEmail = (event) => {
    updateDetailsMethod((prevDetails) => ({
      ...prevDetails,
      email: event.target.value,
    }));
  };

  //select department
  const onSelectDepartment = (event) => {
    updateDetailsMethod((prevDetails) => ({
      ...prevDetails,
      selectDepartMent: event.target.value,
    }));
  };

  //empty all input fields
  const clearallInputFields = () => {
    updateDetailsMethod();
  };

  //add name, email,selectDepartment
  const addUserFields = () => {
    const { name, email, selectDepartMent, errorMsg } = userDetails;
    return (
      <div class="all-input-fields-container">
        <div className="input-field">
          <label htmlFor="name">NAME</label>
          <input
            type="text"
            id="name"
            value={name}
            placeholder="Enter your name...."
            onChange={onChangeUsername}
          />
          <p> {errorMsg}</p>
        </div>

        <div className="input-field">
          <label htmlFor="email">EMAIL</label>
          <input
            type="email"
            id="email"
            value={email}
            placeholder="Enter your email...."
            onChange={onChangeEmail}
          />
          <p> {errorMsg}</p>
        </div>

        <div className="input-field">
          <label htmlFor={selectDepartMent}>Select Department</label>
          <select value={selectDepartMent} onChange={onSelectDepartment}>
            {allDepartments.map((eachDepartment) => (
              <option
                key={eachDepartment.departmentId}
                value={eachDepartment.departmentId}
              >
                {eachDepartment.departmentName}
              </option>
            ))}
          </select>
        </div>
        <div className="form-buttons">
          <button onClick={clearallInputFields}>Clear</button>
          <button>Submit</button>
        </div>
      </div>
    );
  };

  const showError = () => {
    updateDetailsMethod((prevDetails) => ({
      ...prevDetails,
      erroMsg: "Is Required",
    }));
  };

  const showSuccess = () => {
    const { name, email, errorMsg } = userDetails;
    const newUser = {
      name,
      email,
      errorMsg,
    };

    updateDetailsMethod((prevDetails) => ({
      prevDetails: [...prevDetails.allUserData, newUser],
      name: "",
      email: "",
    }));
  };

  const formValidation = (event) => {
    event.preventDefault();
    const { name, email } = userDetails;
    if (name.trim() === "" && email.trim() === "") {
      showError();
    } else {
      showSuccess();
    }
  };

  return (
    <form className="form-card" onSubmit={formValidation}>
      {addUserFields()}
    </form>
  );
};

export default Userform;
