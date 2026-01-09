import React from 'react'

const TodoFooter = () => {
  return (
    <div className='flex flex-col items-center justify-center  mt-3.5  p-2.5'>
      <p className=' font-normal text-xs  '>&copy; 2025 Todo App. All rights reserved.</p>
      <div className='text-xs font-semibold flex gap-2.5 mt-3.5 '>
      <a href="#">Home</a><a href="#">Task</a><a href="#">About</a>
      </div>
    </div>
  )
}

export default TodoFooter