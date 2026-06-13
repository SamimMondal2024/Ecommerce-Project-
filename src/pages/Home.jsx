// import React, { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { ProductContext } from "../context/ProductContext";

// const Home = () => {
//   const { products } = useContext(ProductContext);
//   const navigate = useNavigate();
//   const [search, setSearch] = useState("");

//   if (!products || products.length === 0) {
//     return <div className="text-center text-white mt-20">Loading...</div>;
//   }

//   // Filter products based on search
//   const filteredProducts = products.filter((product) =>
//     product.title.toLowerCase().includes(search.toLowerCase())
//   );

//   const displayProducts = filteredProducts.slice(0, 12);

//   return (
//     <>
//       {/* 🔎 SEARCH BAR */}
//       <div className="w-full flex justify-center pt-10 bg-gradient-to-r from-black via-gray-900 to-black">
//         <input
//           type="text"
//           placeholder="Search products..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-[50%] px-6 py-3 rounded-full bg-gray-800 text-white outline-none border border-gray-700 focus:border-green-500 transition"
//         />
//       </div>

//       {/* 🔥 HERO SECTION */}
//       <div className="min-h-[50vh] flex flex-col items-center justify-center py-6 bg-gradient-to-r from-black via-gray-900 to-black text-white text-center">
//         <h1 className="text-5xl font-bold mb-6">
//           Discover Your Favorite Products
//         </h1>

//         <p className="text-lg text-gray-300 mb-8 max-w-2xl">
//           Shop the most trending and top rated products curated specially based on user interest.
//         </p>

//         <div className="flex gap-6">
//           <button
//             onClick={() => navigate("/products")}
//             className="bg-green-500 px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition"
//           >
//             Start
//           </button>

//           <button
//             onClick={() => navigate("/about")}
//             className="border border-gray-500 px-8 py-3 rounded-full hover:bg-gray-800 transition"
//           >
//             Learn More
//           </button>
//         </div>
//       </div>

//       {/* 🔥 MOST RELATED ITEMS */}
//       <div className="px-10 pb-10 bg-black text-white">
//         <h2 className="text-3xl font-bold mb-6">
//           🔥 Most Related Items
//         </h2>

//         {/* Horizontal Scroll */}
//         <div className="flex gap-6 overflow-x-auto scrollbar-hide">
//           {displayProducts.map((product) => (
//             <div
//               key={product.id}
//               onClick={() => navigate(`/product/${product.id}`)}
//               className="min-w-[250px] bg-gray-800 p-5 rounded-2xl hover:scale-105 transition cursor-pointer flex-shrink-0"
//             >
//               <img
//                 src={product.thumbnail}
//                 alt={product.title}
//                 className="h-40 w-full object-cover rounded-xl mb-4"
//               />
//               <h3 className="text-lg font-semibold">
//                 {product.title}
//               </h3>
//               <p className="text-green-400 font-bold">
//                 ${product.price}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Home;

import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import { ViewContext } from "../context/ViewContext";

const Home = () => {
  const { products } = useContext(ProductContext);
  const { viewCounts } = useContext(ViewContext);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  if (!products || products.length === 0) {
    return <div className="text-center text-white mt-20">Loading...</div>;
  }

  // Filter products based on search
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const displayProducts = filteredProducts.slice(0, 12);

  // 🔥 Interested Products (viewed more than 2 times)
  const interestedProducts = products.filter(
    (product) => viewCounts[product.id] > 2
  );

  return (
    <>
      {/* 🔎 SEARCH BAR */}
      <div className="w-full flex justify-center pt-10 bg-gradient-to-r from-black via-gray-900 to-black">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[50%] px-6 py-3 rounded-full bg-gray-800 text-white outline-none border border-gray-700 focus:border-green-500 transition"
        />
      </div>

      {/* 🔥 HERO SECTION */}
      <div className="min-h-[50vh] flex flex-col items-center justify-center py-6 bg-gradient-to-r from-black via-gray-900 to-black text-white text-center">
        <h1 className="text-5xl font-bold mb-6">
          Discover Your Favorite Products
        </h1>

        <p className="text-lg text-gray-300 mb-8 max-w-2xl">
          Shop the most trending and top rated products curated specially based on user interest.
        </p>

        <div className="flex gap-6">
          <button
            onClick={() => navigate("/products")}
            className="bg-green-500 px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition"
          >
            Start
          </button>

          <button
            onClick={() => navigate("/about")}
            className="border border-gray-500 px-8 py-3 rounded-full hover:bg-gray-800 transition"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* 🔥 YOUR MOST VIEWED (NEW SECTION) */}
      {interestedProducts.length > 0 && (
        <div className="px-10 py-10 bg-black text-white">
          <h2 className="text-3xl font-bold mb-6">
            🔥 Your Most Viewed Items
          </h2>

          <div className="flex gap-6 overflow-x-auto">
            {interestedProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                className="min-w-[250px] bg-gray-800 p-5 rounded-2xl hover:scale-105 transition cursor-pointer flex-shrink-0"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-40 w-full object-cover rounded-xl mb-4"
                />
                <h3 className="text-lg font-semibold">
                  {product.title}
                </h3>
                <p className="text-green-400 font-bold">
                  ${product.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 🔥 MOST RELATED ITEMS (Your Original Section) */}
      <div className="px-10 pb-10 bg-black text-white">
        <h2 className="text-3xl font-bold mb-6">
          🔥 Most Related Items
        </h2>

        <div className="flex gap-6 overflow-x-auto scrollbar-hide">
          {displayProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="min-w-[250px] bg-gray-800 p-5 rounded-2xl hover:scale-105 transition cursor-pointer flex-shrink-0"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-40 w-full object-cover rounded-xl mb-4"
              />
              <h3 className="text-lg font-semibold">
                {product.title}
              </h3>
              <p className="text-green-400 font-bold">
                ${product.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;