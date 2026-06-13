import { createContext, useState } from "react";

export const ViewContext = createContext();

export const ViewProvider = ({ children }) => {
  const [viewCounts, setViewCounts] = useState({});
  const [ratings, setRatings] = useState({});
  const [viewedProducts, setViewedProducts] = useState([]);

  const trackView = (product) => {
    // Update view count
    setViewCounts((prev) => {
      const newCount = prev[product.id] ? prev[product.id] + 1 : 1;
      return { ...prev, [product.id]: newCount };
    });

    // Increase rating randomly
    setRatings((prev) => {
      const randomIncrease = Math.random() * 0.5;
      const currentRating = prev[product.id] || 3;
      const newRating = Math.min(5, currentRating + randomIncrease);

      return { ...prev, [product.id]: newRating };
    });

    // Store product info
    setViewedProducts((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev;
      return [...prev, product];
    });
  };

  return (
    <ViewContext.Provider
      value={{ viewCounts, ratings, viewedProducts, trackView }}
    >
      {children}
    </ViewContext.Provider>
  );
};