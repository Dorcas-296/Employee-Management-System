import React from 'react'

const PageCard = ({text, number, icon, color}) => {
  return (
    <div className='rounded-lg bg-white flex items-center p-4 justify-between border-gray-200 shadow-sm'>
      <div className='pl-2 py-1 px-4'>
        <p className='text-sm font-semibold'>{text}</p>
        <p className='text-2xl font-bold mt-1'>{number}</p>
      </div>

      <div className={`text-xl bg-purple-500 text-white p-3 rounded-md ${color}`}>
        {icon}
      </div>
    </div>
  )
}

export default PageCard