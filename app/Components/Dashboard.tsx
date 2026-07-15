import React from 'react'

const Dashboard = () => {
  return (
    <div>
        <h1 className='text-center text-2xl font-bold mt-5'>Dashboard</h1>

        <div className='flex gap-14 flex-wrap mt-3 justify-center'>
      <div className='bg-yellow-400 h-[180px] w-[200px] rounded-xl text-center text-white font-bold '>
        <p className='mt-14'>Total Applicaions</p>
        <p>55</p>
      </div>

      <div className='bg-blue-500 h-[180px] w-[200px] rounded-xl text-center text-white font-bold '>
        <p className='mt-14'>Applied</p>
        <p>35</p>
      </div>

      <div className='bg-green-500 h-[180px] w-[200px] rounded-xl text-center text-white font-bold '>
        <p className='mt-14'>Interviewed</p>
        <p>13</p>
      </div>

      <div className='bg-red-500 h-[180px] w-[200px] rounded-xl text-center text-white font-bold '>
        <p className='mt-14'>Rejected</p>
        <p>7</p>
      </div>
    </div>

</div>

  )
}

export default Dashboard
