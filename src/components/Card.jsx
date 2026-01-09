import React from 'react'

const Card = () => {
const data = [
    {
        name:"Ramlal",
        description:"dbnjkabfka dkjab",
        buttonName:"work more"
    },
     {
        name:"Harilal",
        description:"dbnjkabfka dkjab",
        buttonName:"work more"
    },
     {
        name:"Sita kumari",
        description:"dbnjkabfka dkjab",
        buttonName:"work more"
    },
     {
        name:"Rita",
        description:"dbnjkabfka dkjab",
        buttonName:"work more"
    }
]

  return (
  <div>
   {data.map((val,i)=>{
    return (
           <div>
        <div>
            {val.name}
        </div>
        <div>
            {val.description}
        </div>
        <div>
            <button>
                {val.buttonName}
            </button>
        </div>
    </div>
    )
   })}
  </div>
  )
}

export default Card