"use client";

import { useState } from "react";
import styles from "./like.module.css";

export default function Like({ postId }: { postId: string }) {
    const [like, setLike] = useState(0);
    return (
        <div className={styles.like}>
            <span>Likes: {like}</span>
            <button onClick={() => {
                setLike((prev) => prev + 1);
                console.log(`TODO: Send to API that Post ${postId} liked! `);
            }}>❤️</button>
        </div>
    );
}
