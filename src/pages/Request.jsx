import { useEffect, useState } from "react"
import React from "react"
import { useDispatch, useSelector } from "react-redux"
import axiosClient from "../utils/axiosClient"
import { addRequest } from "../utils/requestSlice"

const Request = () => {
  const request = useSelector((store) => store.request)
  const dispatch = useDispatch()
  const [loading, setIsLoading] = useState(false)


  const receivedRequest = async (status, _id) => {
    try {
        setIsLoading(true);

        const res = await axiosClient.post(
            `/request/review/${status}/${_id}`
        );

        console.log(res.data);

        dispatch(removeRequest(_id));

    } catch (err) {
        console.log(err);
    } finally {
        setIsLoading(false);
    }
};

  const getReuest = async () => {
    try {
      setIsLoading(true)
      const res = await axiosClient.get("user/requests/received")
      dispatch(addRequest(res.data.data))

    }
    catch (err) {
      console.log(err)

    }
    finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    getReuest();

  }, [])

  return (
    <div className="min-h-screen bg-base-200 px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Connection Requests
          </h1>
          <p className="text-base-content/60 mt-2">
            People who want to connect with you
          </p>
        </div>

        {/* Request List */}
        <div className="space-y-4">

          {request?.map((req) => (
            <div
              key={req._id}
              className="card bg-base-100 shadow-md"
            >
              <div className="card-body flex flex-row items-center gap-4">

                {/* Profile Image */}
                <div className="avatar">
                  <div className="w-16 rounded-full">
                    <img
                      src={req.fromUserId?.photoUrl || "https://placehold.co/100"}
                      alt="Profile"
                    />
                  </div>
                </div>

                {/* User Details */}
                <div className="flex-1">
                  <h2 className="font-bold text-lg">
                    {req.fromUserId?.firstName}{" "}
                    {req.fromUserId?.lastName}
                  </h2>

                  <p className="text-sm text-base-content/60">
                    {req.fromUserId?.about || "Wants to connect with you"}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => receivedRequest("accepted", req._id)}
                  >
                    Accept
                  </button>

                  <button
                    className="btn btn-error btn-sm"
                    onClick={() => receivedRequest("rejected", req._id)}
                  >
                    Reject
                  </button>
                </div>

              </div>
            </div>
          ))}

        </div>

        {/* Empty State */}
        {request?.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">💌</div>
            <h2 className="text-xl font-bold">
              No Requests Yet
            </h2>
            <p className="text-base-content/60 mt-2">
              When someone sends you a request,
              it will appear here.
            </p>
          </div>
        )}

      </div>
    </div>
  )

}
export default Request