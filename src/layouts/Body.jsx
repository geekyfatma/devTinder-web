
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axiosClient from "../utils/axiosClient";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";


const Body = () => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store) => store.user)
  const fetchUser = async () => {
    try {
      setIsLoading(true);

      const response = await axiosClient.get("/profile/view");

      dispatch(addUser(response.data));

    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      }

      console.error(
        "Fetch user error:",
        err.response?.data || err.message
      );

    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!userData) {
      fetchUser();
    }

  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

    </div>
  );
};

export default Body;
