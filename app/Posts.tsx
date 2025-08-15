import Link from "next/link"

export default async function Posts() {
  // await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate loading delay
  const data = await fetch('https://jsonplaceholder.typicode.com/posts')
  const posts = await data.json()
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <Link href={`/posts/${post.id}`}>{post.title}</Link>
        </li>
      ))}
    </ul>
  )
}