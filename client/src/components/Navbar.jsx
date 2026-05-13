import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='bg-green-500 text-white p-4 flex justify-between'>
      <h1 className='text-2xl font-bold'>Blog Platform</h1>

      <div className='space-x-4'>
        <Link to='/'>Home</Link>
        <Link to='/create'>Create</Link>
        <Link to='/login'>Login</Link>
      </div>
    </div>
  )
}

export default Navbar