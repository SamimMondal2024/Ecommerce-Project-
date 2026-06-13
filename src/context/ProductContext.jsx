import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [viewCounts, setViewCounts] = useState({});
  const [mostRelated, setMostRelated] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
      .then((res) => res.json())
      .then((data) => {
        if (!data.meals) return;

        // Convert API data to your old product structure
        const formattedData = data.meals.map((meal) => ({
          id: Number(meal.idMeal),
          title: meal.strMeal,
          description: meal.strInstructions.slice(0, 100) + "...",
          price: Math.floor(Math.random() * 300) + 100, // fake price
          rating: (Math.random() * 5).toFixed(1),
          brand: meal.strArea,
          category: meal.strCategory,
          thumbnail: meal.strMealThumb,
        }));

        setProducts(formattedData);
      });
  }, []);

  const trackView = (product) => {
    setViewCounts((prev) => {
      const count = (prev[product.id] || 0) + 1;
      const updatedCounts = { ...prev, [product.id]: count };

      if (count >= 2) {
        setMostRelated((prevRelated) => {
          const exists = prevRelated.find(
            (item) => item.id === product.id
          );

          if (!exists) {
            return [...prevRelated, product];
          }

          return prevRelated;
        });
      }

      return updatedCounts;
    });
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        mostRelated,
        trackView,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};