import React from 'react' 


const AllDirectoryUsersData=React.createContext({
    usersList:[],
    addUser=()=>{},
    deleteUser=()=>{}
})

export default AllDirectoryUsersData