// import { useEffect, useState, useRef, useCallback } from "react";
// import { useNavigate } from "react-router-dom";

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [skip, setSkip] = useState(0);
//   const [loading, setLoading] = useState(false);

//   const observer = useRef();
//   const limit = 8;
//   const navigate = useNavigate();

//   const fetchProducts = async () => {
//     if (loading) return;

//     setLoading(true);

//     const res = await fetch(
//       `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
//     );
//     const data = await res.json();

//     // If API ends, restart from beginning
//     if (data.products.length === 0) {
//       setSkip(0);
//       setLoading(false);
//       return;
//     }

//     setProducts((prev) => [...prev, ...data.products]);
//     setSkip((prev) => prev + limit);
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const lastProductRef = useCallback(
//     (node) => {
//       if (loading) return;
//       if (observer.current) observer.current.disconnect();

//       observer.current = new IntersectionObserver((entries) => {
//         if (entries[0].isIntersecting) {
//           fetchProducts();
//         }
//       });

//       if (node) observer.current.observe(node);
//     },
//     [loading]
//   );

//   return (
//     <div className="bg-gray-900 text-white px-10 py-20">
//       <h2 className="text-4xl font-bold text-center mb-12">
//         🛍 All Products
//       </h2>

//       <div className="grid md:grid-cols-4 gap-10">
//         {products.map((product, index) => {
//           if (products.length === index + 1) {
//             return (
//               <div
//                 ref={lastProductRef}
//                 key={index}
//                 onClick={() => navigate(`/product/${product.id}`)}
//                 className="bg-gray-800 p-6 rounded-3xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
//               >
//                 <img
//                   src={product.thumbnail}
//                   alt={product.title}
//                   className="rounded-xl mb-4"
//                 />
//                 <h3 className="text-lg font-semibold mb-2">
//                   {product.title}
//                 </h3>
//                 <p className="text-green-400 font-bold">
//                   ${product.price}
//                 </p>
//                 <p className="text-yellow-400 text-sm">
//                   ⭐ {product.rating}
//                 </p>
//               </div>
//             );
//           } else {
//             return (
//               <div
//                 key={index}
//                 onClick={() => navigate(`/product/${product.id}`)}
//                 className="bg-gray-800 p-6 rounded-3xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
//               >
//                 <img
//                   src={product.thumbnail}
//                   alt={product.title}
//                   className="rounded-xl mb-4"
//                 />
//                 <h3 className="text-lg font-semibold mb-2">
//                   {product.title}
//                 </h3>
//                 <p className="text-green-400 font-bold">
//                   ${product.price}
//                 </p>
//                 <p className="text-yellow-400 text-sm">
//                   ⭐ {product.rating}
//                 </p>
//               </div>
//             );
//           }
//         })}
//       </div>

//       {loading && (
//         <p className="text-center mt-10 text-gray-400">
//           Loading more products...
//         </p>
//       )}
//     </div>
//   );
// };

// export default Products;

import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const searchTerms = ["chicken", "beef", "rice", "fish", "egg"];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);

  const observer = useRef();
  const navigate = useNavigate();

  const fetchProducts = async () => {
    if (loading || page >= searchTerms.length) return;

    setLoading(true);

    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerms[page]}`
    );
    const data = await res.json();

    if (data.meals) {
      const formattedData = data.meals.map((meal) => ({
        id: meal.idMeal,
        title: meal.strMeal,
        thumbnail: meal.strMealThumb,
        price: Math.floor(Math.random() * 300) + 100, // fake price
        rating: (Math.random() * 5).toFixed(1), // fake rating
      }));

      setProducts((prev) => [...prev, ...formattedData]);
    }

    setPage((prev) => prev + 1);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const lastProductRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          fetchProducts();
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading]
  );

  return (
    <div className="bg-gray-900 text-white px-10 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        🍽 All Food Items
      </h2>

      <div className="grid md:grid-cols-4 gap-10">
        {products.map((product, index) => {
          const card = (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="bg-gray-800 p-6 rounded-3xl shadow-lg hover:scale-105 transition duration-300 cursor-pointer"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="rounded-xl mb-4"
              />
              <h3 className="text-lg font-semibold mb-2">
                {product.title}
              </h3>
              <p className="text-green-400 font-bold">
                ₹{product.price}
              </p>
              <p className="text-yellow-400 text-sm">
                ⭐ {product.rating}
              </p>
            </div>
          );

          if (products.length === index + 1) {
            return (
              <div ref={lastProductRef} key={product.id}>
                {card}
              </div>
            );
          }

          return card;
        })}
      </div>

      {loading && (
        <p className="text-center mt-10 text-gray-400">
          Loading more food items...
        </p>
      )}
    </div>
  );
};

export default Products;
