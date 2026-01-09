import axios from "axios";
import React, { useEffect, useState } from "react";
import { IoStar } from "react-icons/io5";
import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
const Products = () => {
  const [product, setProduct] = useState([]);
// const navigate = useNavigate()
  //Create state variable named search
  const [search, setSearch] = useState("");
  // const [category, setCategory] = useState("");  //Catogeryfilter

  const fetchData = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setProduct(res.data);
    console.log("Product data", res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);
  const uniqueCatogery= [...new Set(product.map((item) => item.category))];
  //creat function to filter product data
  const filteredProduct = product.filter((item)=> {
    const term = search.toLowerCase();
    const matchSearch =
      item.title.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      item.category.toLowerCase().includes(term);
      const matchCatogery = category ? item.category === category : true;
      return matchCatogery && matchCatogery;
    
  });
  return (
    <div>
      {/* Search bar */}

      <input
      type="text"
      placeholder="search items..."
      value={search}
      onChange={(e)=> setSearch(e.target.value)}
      className="border border-gray-400 rounded px-4 py-2 w-1/3 focus:outline-none mt-10 ml-10"
      />

      <select 
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="border border-gray-400 rounded px-4 py-2"
      >
        <option value ="">All Categories</option>
        {uniqueCatogery.map((value)=>{
          return<option value={value}>{value}</option>;
        })}
      </select>

      
    <div className="grid grid-cols-6  gap-10 p-10">
      {filteredProduct.map((value, index) => {
        return (
          <Link to={`/products/${value.id}`}>
            <div className=" p-6 border flex flex-col" key={index} onClick={()=>{
          }} >
            <div>
              <img
                src={value.image}
                alt={value.title}
                className="h-24 mx-auto"
              />
            </div>
            <div className="text-sm font-semibold p-2 mt-3 text-center">
              {value.title}
            </div>
            <div className="flex justify-between items-center mb-10">
              <div className="font-bold text-blue-500">$ {value.price}</div>
              <div className="font-bold  text-sm text-orange-600 flex gap-1 items-center">
                <IoStar /> {value.rating.rate}({value.rating.count})
              </div>
            </div>
            <div className="w-full bg-blue-500 text-white font-semibold text-sm px-4 py-2 rounded text-center cursor-pointer">
              <button>View more</button>
            </div>
          </div>
          </Link>
        );
      })}
    </div>
    </div>
  );
};

export default Products;




// import axios from "axios";
// import React, { useEffect, useState } from "react";

// const Products = () => {
//   const [product, setProducts] = useState([]);
//   const fetchData = async() => {
//     const res = await axios.get("https://fakestoreapi.com/products");
//     setProducts (res.data);
//     console.log(res.data);
//   };
//   useEffect (() => {
//     fetchData();
//   }, []);
//   return (
//     <div>
//      <div>
//        {product.map((val, i) => {
//         return <div key={i}>{val.title}</div>;
//         })}
//      </div>
//     </div>
//   );
// };
// export default Products;


