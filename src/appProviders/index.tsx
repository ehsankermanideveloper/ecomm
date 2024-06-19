"use client";
import { Children } from "@/_types/Children";
import React from "react";

export default function AppProviders(props: Children) {
    return <>{props.children}</>;
}
