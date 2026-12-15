"use client";

import { useEffect, useState } from "react";

export function ApiTest() {
    const [text, setText] = useState(
        "Loading health check component 🟡",
    );

    useEffect(() => {
        setText("Sending api request 🟡");

        fetch("/api/health")
            .then((res) => res.json())
            .then((json) => {
                const { status } = json;

                switch (status) {
                    case "healthy":
                        setText("Health check looks good 🟢");
                        break;
                    case "unhealthy":
                        setText("Health check api returned unhealthy");
                        break;
                    default:
                        setText(`Unknown health check status: ${status} 🟡`);
                        break;
                }
            }).catch((reason) => {
                setText("Health check failed 🔴");
                console.error("Health check failed with reason:\n", reason);
            });
    }, []);

    return <p>{text}</p>;
}
