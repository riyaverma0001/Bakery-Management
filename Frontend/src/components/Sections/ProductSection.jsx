import { useNavigate } from "react-router-dom";
import { useGetProductsQuery, useAddToCartMutation } from "../../app/ApiSlice";
import { jwtDecode } from "jwt-decode"; 
import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { flyToCart } from "../../utils/flyToCart";

export default function ProductSection() {
  const { data, isLoading: productsLoading, error } = useGetProductsQuery();
  const [addToCart] = useAddToCartMutation();
  const [loadingProductId, setLoadingProductId] = useState(null);
  const navigate = useNavigate();

  // Refs
  const productRefs = useRef([]); // Array of refs for product images

  if (productsLoading) return <p className="text-center py-4">Loading product section...</p>;
  if (error) return <p className="text-center py-4 text-red-500">Failed to load product section</p>;

  const sectionHeading = data?.productData[0]?.sectionHeading;
  const sectionSubheading = data?.productData[0]?.sectionSubheading;
  const products = data?.productData[0]?.products;

  const handleAddToCart = async (product, imgRef) => {
    const token = localStorage.getItem("userToken");

    if (!token) {
      toast.error("Please login first");
      navigate("/api/login");
      return;
    }

    const decoded = jwtDecode(token); 
    const userId = decoded.id || decoded.userId || decoded._id;

    // Fly to cart animation using the real cart icon
    const cartEl = document.getElementById("cart-icon");
    if (imgRef && cartEl) {
      flyToCart(imgRef, cartEl);
    }

    try {
      setLoadingProductId(product._id);
      await addToCart({
        userId,
        productId: product._id,
        quantity: 1,
        price: product.price,
      }).unwrap();

      toast.success("Product added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Product not added");
    } finally {
      setLoadingProductId(null);
    }
  };

  return (
    <section id="products" className="my-16 px-6 md:px-12">
      {/* Section Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-2">{sectionHeading}</h2>
      <h3 className="font-['lora'] italic text-xl md:text-2xl text-gray-700 mb-8">{sectionSubheading}</h3>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products?.map((product, index) => {
          // Create ref for each product image
          if (!productRefs.current[index]) productRefs.current[index] = null;

          return (
            <div key={index} className="product-card bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition">
              <div className="product-img w-full h-64 overflow-hidden">
                <img
                  ref={(el) => productRefs.current[index] = el}
                  src={
                  product.image?.startsWith("/uploads")
                    ? `http://localhost:3000${product.image}` // backend uploaded image
                    : product.image // React frontend local image
                }
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              

              </div>

              <div className="card-content p-4 text-center">
                <h4 className="text-xl font-semibold mb-2">{product.name}</h4>
                <button
                  onClick={() => handleAddToCart(product, productRefs.current[index])}
                  className="bg-[#94c9d9] text-white px-4 py-2 rounded-lg hover:bg-[#7bb3c2] transition"
                  disabled={loadingProductId === product._id}
                >
                  {loadingProductId === product._id ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}