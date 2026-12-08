import { useSelector } from "react-redux"
import EditProfile from "../components/EditProfile"
import React from "react"
const Profile = () =>{
    const user = useSelector((store) => store.user);
    return(
        user && (
            <>
       
          <EditProfile user={user} />
            </>
        )
        
    )
}

export default Profile