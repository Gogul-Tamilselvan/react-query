"use client"

import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query"
import setData from "../utils/setData";




export default function usemutation() {
    const queryClient = useQueryClient();

    const { mutate, isError, error, isPending, isSuccess, } = useMutation({
        mutationFn: setData,
        // onSuccess: () => { queryClient.invalidateQueries({ queryKey: [GETDATA] }) }
    })


    //  sending dummy data to test
    return <div>
        <button
            className="px-6 py-2 bg-green-500 text-white rounded"
            onClick={() =>
                mutate({ name: "New User", email: "new@user.com" })
            }
        >
            Add User
        </button>

        {isPending && <p>Adding user...</p>}
        {isError && <p>Error: {error.message}</p>}
        {isSuccess && <p>User added successfully! </p>}
    </div>
}