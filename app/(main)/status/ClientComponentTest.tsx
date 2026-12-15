"use client";

import { useEffect, useState } from "react";

export function ClientComponentTest() {
    const [text, setText] = useState(
        "This client side component did not render 🔴",
    );

    useEffect(() => {
        setText("This client side component renders 🟢");
    }, []);

    return <p>{text}</p>;
}
