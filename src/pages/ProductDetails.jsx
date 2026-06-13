// import { useParams, useNavigate } from "react-router-dom";
// import { useContext, useEffect } from "react";
// import { ProductContext } from "../context/ProductContext";

// const ProductDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { products, trackView, addToCart } = useContext(ProductContext);

//   const product = products.find(
//     (item) => item.id === Number(id)
//   );

//   useEffect(() => {
//     if (product) {
//       trackView(product);
//     }
//   }, [product]);

//   if (!product) return <div className="text-white p-10">Loading...</div>;

//   const handleBuyNow = () => {
//     addToCart(product);
//     navigate("/checkout"); // create checkout page if needed
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen p-8">
//       <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-lg p-8 grid md:grid-cols-2 gap-10">

//         {/* LEFT SIDE - IMAGE */}
//         <div className="flex flex-col items-center">
//           <img
//             src={product.thumbnail}
//             alt={product.title}
//             className="w-96 h-96 object-contain"
//           />

//           {/* BUTTONS */}
//           <div className="flex gap-4 mt-8 w-full">
//             <button
//               onClick={() => addToCart(product)}
//               className="w-1/2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold"
//             >
//               Add to Cart
//             </button>

//             <button
//               onClick={handleBuyNow}
//               className="w-1/2 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold"
//             >
//               Buy Now
//             </button>
//           </div>
//         </div>

//         {/* RIGHT SIDE - DETAILS */}
//         <div>
//           <h1 className="text-3xl font-bold text-gray-800">
//             {product.title}
//           </h1>

//           <p className="text-gray-600 mt-4">
//             {product.description}
//           </p>

//           <p className="text-3xl text-green-600 font-bold mt-6">
//             ${product.price}
//           </p>

//           <div className="mt-6">
//             <p className="text-sm text-gray-500">
//               ⭐ {product.rating} Rating
//             </p>
//             <p className="text-sm text-gray-500 mt-2">
//               Brand: {product.brand}
//             </p>
//             <p className="text-sm text-gray-500 mt-2">
//               Category: {product.category}
//             </p>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default ProductDetails;

// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";

// const ProductDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [product, setProduct] = useState(null);
//   const [related, setRelated] = useState([]);

//   useEffect(() => {
//     window.scrollTo(0, 0);

//     fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.meals) {
//           const meal = data.meals[0];
//           setProduct(meal);

//           fetch(
//             `https://www.themealdb.com/api/json/v1/1/filter.php?c=${meal.strCategory}`
//           )
//             .then((res) => res.json())
//             .then((rel) => {
//               if (rel.meals) {
//                 const formatted = rel.meals
//                   .filter((item) => item.idMeal !== id)
//                   .map((item) => ({
//                     id: item.idMeal,
//                     title: item.strMeal,
//                     image: item.strMealThumb,
//                     price: Math.floor(Math.random() * 300) + 150,
//                   }));

//                 setRelated(formatted);
//               }
//             });
//         }
//       });
//   }, [id]);

//   if (!product)
//     return <p className="text-center mt-10 text-white">Loading...</p>;

//   const originalPrice = Math.floor(Math.random() * 400) + 400;
//   const discount = 30;
//   const finalPrice = Math.floor(originalPrice - (originalPrice * discount) / 100);
//   const rating = (Math.random() * 5).toFixed(1);

//   return (
//     <div className="min-h-screen py-8 px-6 bg-black text-white">

//       {/* Main Section */}
//       <div className="bg-gray-900 rounded-lg shadow-lg p-6 grid md:grid-cols-2 gap-8">

//         {/* Image */}
//         <img
//           src={product.strMealThumb}
//           alt={product.strMeal}
//           className="rounded-lg w-full h-96 object-cover"
//         />

//         {/* Details */}
//         <div>
//           <h2 className="text-3xl font-semibold mb-4">
//             {product.strMeal}
//           </h2>

//           <p className="text-yellow-400 mb-2">
//             ⭐ {rating} Rating
//           </p>

//           {/* Pricing */}
//           <div className="mb-4">
//             <span className="text-3xl font-bold text-green-400">
//               ₹{finalPrice}
//             </span>

//             <span className="line-through ml-3 text-gray-400">
//               ₹{originalPrice}
//             </span>

//             <span className="ml-3 text-green-400 font-semibold">
//               {discount}% off
//             </span>
//           </div>

//           <p className="text-sm text-gray-300 leading-relaxed mb-6">
//             {product.strInstructions.slice(0, 250)}...
//           </p>

//           {/* Buttons */}
//           <div className="flex gap-4">
//             <button className="bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded-md font-semibold text-black">
//               Add to Cart
//             </button>

//             <button className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-md font-semibold text-white">
//               Buy Now
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Related Section */}
//       <div className="mt-12">
//         <h3 className="text-2xl font-semibold mb-6">
//           Related Items
//         </h3>

//         <div className="flex gap-4 overflow-x-auto pb-4">
//           {related.map((item) => (
//             <div
//               key={item.id}
//               onClick={() => navigate(`/product/${item.id}`)}
//               className="min-w-[220px] bg-gray-900 p-3 rounded-lg shadow cursor-pointer hover:shadow-xl transition"
//             >
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="rounded-md h-40 w-full object-cover mb-2"
//               />
//               <h4 className="text-sm font-medium truncate text-white">
//                 {item.title}
//               </h4>
//               <p className="text-green-400 font-semibold">
//                 ₹{item.price}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>

//     </div>
//   );
// };

// export default ProductDetails;
// ------------------------------------------

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { ViewContext } from "../context/ViewContext";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trackView, ratings } = useContext(ViewContext);

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);

    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.meals) {
          const meal = data.meals[0];

          const formattedProduct = {
            id: meal.idMeal,
            title: meal.strMeal,
            image: meal.strMealThumb,
          };

          setProduct(meal);
          trackView(formattedProduct);

          fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?c=${meal.strCategory}`
          )
            .then((res) => res.json())
            .then((rel) => {
              if (rel.meals) {
                const formatted = rel.meals
                  .filter((item) => item.idMeal !== id)
                  .map((item) => ({
                    id: item.idMeal,
                    title: item.strMeal,
                    image: item.strMealThumb,
                    price: Math.floor(Math.random() * 300) + 150,
                  }));

                setRelated(formatted);
              }
            });
        }
      });
  }, [id]);

  if (!product)
    return <p className="text-center mt-10 text-white">Loading...</p>;

  const originalPrice = 800;
  const discount = 30;
  const finalPrice = 560;
  const rating = ratings[id]?.toFixed(1) || "3.5";

  return (
    <div className="min-h-screen py-8 px-6 bg-black text-white">
      <div className="bg-gray-900 rounded-lg shadow-lg p-6 grid md:grid-cols-2 gap-8">
        <img
          src={product.strMealThumb}
          alt={product.strMeal}
          className="rounded-lg w-full h-96 object-cover"
        />

        <div>
          <h2 className="text-3xl font-semibold mb-4">
            {product.strMeal}
          </h2>

          <p className="text-yellow-400 mb-2">
            ⭐ {rating} Rating
          </p>

          <div className="mb-4">
            <span className="text-3xl font-bold text-green-400">
              ₹{finalPrice}
            </span>

            <span className="line-through ml-3 text-gray-400">
              ₹{originalPrice}
            </span>

            <span className="ml-3 text-green-400 font-semibold">
              {discount}% off
            </span>
          </div>

          <p className="text-sm text-gray-300 mb-6">
            {product.strInstructions.slice(0, 200)}...
          </p>

          <div className="flex gap-4">
            <button className="bg-yellow-400 px-6 py-2 rounded text-black font-semibold">
              Add to Cart
            </button>

            <button className="bg-green-600 px-6 py-2 rounded text-white font-semibold">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mt-12">
        <h3 className="text-2xl font-semibold mb-6">
          Related Items
        </h3>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {related.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/product/${item.id}`)}
              className="min-w-[220px] bg-gray-900 p-3 rounded-lg shadow cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="rounded-md h-40 w-full object-cover mb-2"
              />
              <h4 className="text-sm font-medium truncate">
                {item.title}
              </h4>
              <p className="text-green-400 font-semibold">
                ₹{item.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;