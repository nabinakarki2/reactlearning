import React from 'react'

const Newcard = () => {
    const cardData=[
        {
            imageUrl:"https://png.pngtree.com/png-vector/20230516/ourmid/pngtree-hand-painted-woman-profile-vector-png-image_7098653.png",
            names:"Emma",
            subject:"Math",
            buttonname:"View Details"
        }
    ]
  return (
    <div className='flex justify-center items-center'>
       {cardData.map((val,i)=>{ 
        return (
            <div className='border border-blue-600 w-96 h-96'>
            <div className=''> <img src={val.imageUrl} alt="Loading..." className='h-20 w-20 mx-auto'/> </div>
          <div className='text-red-100'>Name: {val.names}</div>
        <div>Subject: {val.subject}</div>
        <button>View Details</button>
            </div>

        )
       })}
    </div>
  )
}

export default Newcard