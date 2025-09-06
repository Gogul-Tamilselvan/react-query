"use client"

import { useQuery, useQueryClient } from "@tanstack/react-query";
import fetchdata from "../utils/fetchData";
import Loading from "../components/Loading";

export default function Home() {

  const queryClient = useQueryClient();

  const { data, error, isLoading } = useQuery({
    queryKey: ["GETDATA"],     
    queryFn: fetchdata,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });

  if (error) {
    return <div>Error: {error.message}</div>;
  }


  if (isLoading) {
    return (
      <div>
        <Loading />
      </div>
    );
  }


  return (
    <>
      <button
        className="px-6 py-3 bg-amber-300 rounded mb-5"
        onClick={() =>
          queryClient.invalidateQueries({ queryKey: ["GETDATA"] }) // 👈 fixed
        }
      >
        Refresh
      </button>

      {data?.map((item, index) => (
        <div key={index} className="mb-5 border p-3 rounded">
          <div>
            <b>UserName:</b> {item.name}
          </div>
          <div>
            <b>MailId:</b> {item.email}
          </div>
        </div>
      ))}
    </>
  );
}
