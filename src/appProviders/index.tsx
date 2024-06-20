"use client";
import { Children } from "@/_types/Children";
import React from "react";
import { useQueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function AppProviders(props: Children) {
    const queryClient = useQueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            {props.children}
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    );
}
