import { useState, useEffect } from "react";
//import AllDirectoryUsersData from "../../reactContext/AllDirectoryUserData";

import Header from "../Header";
import SearchandFilter from "../SearchandFilter";
import EachUserRow from "../EachUserRow";
import Pagination from "../Pagination";

import "./index.css";

const apiStatusConstants = {
  initial: "INITIAL",
  inProgress: "IN_PROGRESS",
  success: "SUCCESS",
  failure: "FAILURE",
};

const UserTable = () => {
  const [allUserData, updateAllUserData] = useState({
    apiStatus: apiStatusConstants.initial,
    usersList: [],
  });

  useEffect(() => {
    const getUsersData = async () => {
      const url = `https://jsonplaceholder.typicode.com/users`;
      const options = {
        method: "GET",
      };

      try {
        const response = await fetch(url, options);
        if (response.ok) {
          const data = await response.json();
          console.log(data);
          updateAllUserData((prevData) => ({
            ...prevData,
            usersList: data,
            apiStatus: apiStatusConstants.success,
          }));
        }
      } catch (e) {
        console.log("All users data is not found due to the some issue");
      }
    };
    getUsersData();
  }, []);

  const renderTable = () => {
    const { usersList } = allUserData;
    return (
      <>
        <ul className="header">
          {usersList.map((eachUser) => (
            <EachUserRow userDetails={eachUser} key={eachUser.id} />
          ))}
        </ul>
      </>
    );
  };

  return (
    <>
      <Header />
      <SearchandFilter />
      <div className="user-list-container">
        <div className="table-header-options">
          <label>FirstName</label>
          <label>LastName</label>
          <label>Email</label>
          <label>Department</label>
          <label>Actions</label>
        </div>
        {renderTable()}
      </div>
      <Pagination />
    </>
  );
};

export default UserTable;
