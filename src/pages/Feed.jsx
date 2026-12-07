
import React, { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import axiosClient from "../utils/axiosClient";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedSlice";

const Feed = () => {
    const [isLoading, setIsLoading] = useState(true);
    const feed = useSelector((store) => store.feed);
    const dispatch = useDispatch();
    

    const getFeed = async () => {
        try {
            setIsLoading(true);
            if(feed) return
    
            const response = await axiosClient.get("/user/feed");
            dispatch(addFeed(response.data.data));

    
        } catch (err) {
            console.log(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getFeed();
    }, []);

    if (isLoading) {
        return <div className="text-center mt-10">Loading feed...</div>;
    }

    return (
        <div className="min-h-screen bg-base-200 py-8 px-4">

            <h1 className="text-3xl font-bold text-center mb-8">
                Discover People
            </h1>

            {feed.length === 0 ? (
                <p className="text-center text-gray-500">
                    No users found in your feed.
                </p>
            ) : (
                <div className="flex flex-wrap justify-center gap-6">
                    {feed.map((user) => (
                        <UserCard key={user._id} user={user} />
                    ))}
                </div>
            )}

        </div>
    );
};

export default Feed;
