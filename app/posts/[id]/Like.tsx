"use client";

import { useState } from "react";

export default function Like({ postId }: { postId: string }) {
    const [like, setLike] = useState(0);
    return (
        <>
            <span>Likes: {like}</span>
            <button onClick={() => {
                setLike((prev) => prev + 1);
                console.log(`TODO: Send to API that Post ${postId} liked! `);
            }}>❤️</button>
        </>
    );
}
