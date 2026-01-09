import axios from "axios";
import React, { useState, useEffect } from "react";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const fetchData = async () => {
    const res = await axios.get("https://dummyjson.com/todos");
    setTodos(res.data.todos);
  };
  useEffect(() => {
    fetchData();
  }, []);

   const filterTodos = todos.filter((item) => {
    const term = search.toLowerCase();
    return (
      item.id.toString()===(term) ||
      item.todo.toLowerCase().includes(term) ||
      item.userId.toString()===(term)
      
    );
  });

  return (
    <div>
       <div>
            <input type="text" placeholder= "Search Todo" value={search}
        onChange={(e) => setSearch(e.target.value)} className="w-lg p-2  border m-3"/>
      {filterTodos.map((val, i) => {
        return (
         
          <div className="flex items-center">
          <div key={i} className="flex flex-col pl-4 justify-center border-0 bg-gray-100 rounded-1xl  w-full m-2.5 h-26 font-serif">
            <div>Id : {val.id}</div>
            <div>Todo : {val.todo}</div>
             <div className={val.completed ?"text-green-500 font-serif" : "text-red-600 font-serif"}>Completed : {val.completed ? "True" : "False"}</div>
            <div>UserId : {val.userId}</div>
          </div>
          </div>
          
        );
      })}
    </div>
     </div>
  );
};

export default Todos;
