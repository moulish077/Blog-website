import { Link } from 'react-router-dom'

function PostCard({ post }) {
  return (
    <div className='border p-5 rounded-xl shadow'>
      <h2 className='text-2xl font-bold'>{post.title}</h2>

      <p className='mt-3 text-gray-600'>
        {post.content.substring(0, 100)}...
      </p>

      <Link
        to={`/post/${post._id}`}
        className='text-green-500 mt-4 block'
      >
        Read More
      </Link>
    </div>
  )
}

export default PostCard