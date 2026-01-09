import React from "react";

const Student = () => {
  const studentData = [
    {
        name:"rama",
         course:"web designing",
          duration:"1 month"

     },
     { name:"puja",
         course:"java",
          duration:"1 year" 
        }, 
    { 
        name:"pujan",
         course:"javascript", 
         duration:"8 month" 
        } 
  ];

  return (
    <div>
      {studentData.map((val, i) => {
        return (
          <div key={i}>
            <div>{val.name}</div>
            <div>{val.course}</div>
            <div>{val.duration}</div>
            <hr />
          </div>
        );
      })}
    </div>
  );
};

export default Student;

