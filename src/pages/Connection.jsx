
import React, { useEffect, useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connection = () => {
    const connections = useSelector(
        (store) => store.connections
    );
    const dispatch = useDispatch()
    // const [connections, setConnections] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(false);
  
    const fetchConnections = async () => {
        try {
            setLoading(true);
            const res = await axiosClient.get("/user/connections");
            
            dispatch(addConnections(res.data.data));
        }
        catch (err) {
            console.log("Error fetching connections:", err);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConnections();
    }, []);

    if (!connections) {
        return <h1>Loading...</h1>;
    }
    
    if (connections.length === 0) {
        return <h1>No Connections Found</h1>;
    }

    const filteredConnections = connections.filter((user) => {
        const fullName = `${user.firstName} ${user.lastName}`;
        return fullName.toLowerCase().includes(searchText.toLowerCase());
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[70vh]">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-200 px-4 py-8">

            <div className="max-w-4xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">
                        My Connections
                    </h1>
                    <p className="text-base-content/60 mt-2">
                        Your developer network, all in one place.
                    </p>
                </div>

                {/* Connection Count */}
                <div className="stats shadow bg-base-100 mb-6 w-full">
                    <div className="stat">
                        <div className="stat-title">
                            Total Connections
                        </div>
                        <div className="stat-value text-primary">
                            {connections.length}
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <input
                        type="text"
                        placeholder="Search by name..."
                        className="input input-bordered w-full bg-base-100"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>

                {/* Connection Cards */}
                <div className="flex flex-col gap-4">

                    {filteredConnections.length > 0 ? (
                        filteredConnections.map((user) => (
                            <div
                                key={user._id}
                                className="card bg-base-100 shadow-md hover:shadow-xl transition-shadow"
                            >
                                <div className="card-body p-5">

                                    <div className="flex items-center gap-4">

                                        {/* Profile Image */}
                                        <div className="avatar">
                                            <div className="w-16 h-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                                <img
                                                    src={
                                                        user.photoUrl ||
                                                        "https://placehold.co/100x100?text=User"
                                                    }
                                                    alt={user.firstName}
                                                />
                                            </div>
                                        </div>

                                        {/* User Details */}
                                        <div className="flex-1 min-w-0">

                                            <h2 className="text-lg font-bold">
                                                {user.firstName} {user.lastName}
                                            </h2>

                                            <p className="text-sm text-base-content/70 mt-1">
                                                {user.about || "Developer"}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mt-3">
                                                {user.skills?.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="badge badge-outline badge-primary"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>

                                        </div>

                                        {/* Connection Status */}
                                        <div className="hidden sm:block">
                                            <span className="badge badge-success gap-1">
                                                <span className="w-2 h-2 rounded-full bg-success-content"></span>
                                                Connected
                                            </span>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center bg-base-100 rounded-xl p-10 shadow">
                            <div className="text-5xl mb-4">👥</div>
                            <h2 className="text-xl font-bold">
                                No Connections Found
                            </h2>
                            <p className="text-base-content/60 mt-2">
                                {searchText
                                    ? "Try searching with another name."
                                    : "Start connecting with developers!"}
                            </p>
                        </div>
                    )}

                </div>

            </div>
        </div>
    );
};

export default Connection;
