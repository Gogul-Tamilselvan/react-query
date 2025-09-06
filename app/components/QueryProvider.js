"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"



export default function QueryProvider({children}){

    const [queryclient] = useState(()=>new QueryClient());

    return <QueryClientProvider  client={queryclient}>{children}</QueryClientProvider>

}