import { useState, useEffect } from 'react'
import type { Product } from './types/product'
import ProductCard from './components/ProductCard'

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Server returned an error: " + response.status);
      } 
      return response.json()
    })
    .then((data: Product[]) => {
      setProducts(data);
      setIsLoading(false);
    }) 
    .catch((err: Error) => {
      setError(err.message);
      setIsLoading(false);
    })
  }, [])

  // CASE 1: Still waiting for the API response
  if (isLoading) {
    return (
      <div style={{ padding: "40px", fontFamily: "Arial" }}>
        <p>Loading products...</p>
      </div>
    );
  }

  // CASE 2: An error happened during the fetch
  if (error !== null) {
    return (
      <div style={{ padding: "40px", fontFamily: "Arial", color: "red" }}>
        <p>Something went wrong: {error}</p>
        <p>Check your internet connection and refresh the page.</p>
      </div>
    );
  }

  //CASE 3: Data loaded successfully — show the products
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "24px" }}>
    {/* Page heading */}
      <h1 style={{ marginBottom: "8px" }}>Product Store</h1>
      <p style={{ color: "#64748B", marginBottom: "24px" }}>
        {products.length} products loaded from fakestoreapi.com
      </p>
    {/* Product grid — flexbox wrapping */}
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "16px",
    }}>
      {/* Loop through every product and create a ProductCard for each */}
      {products.map((product: Product) => (
        <ProductCard key={product.id} // React needs a unique key for each item 
        product={product} // pass the product as a prop to ProductCard 
        />
      ))}
    </div>
  </div>
  );
}

export default App
