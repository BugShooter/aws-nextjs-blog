import { notFound } from "next/navigation";
import Like from "./Like";
import styles from "../../page.module.css";

export default async function Post({ params }: { params: { id: string } }) {
    const { id } = params;
    const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const post = await data.json();
    if (!post) {
        return notFound();
    }
    const { userId } = post;
    const userData = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const user = await userData.json();


    return (
        <main className={styles.main}>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
            {user && (<p>by {user.name}</p>)}
            <Like postId={id} />
        </main>
    );
}
