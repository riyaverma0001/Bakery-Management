import {
  useDeleteItemFromCartMutation,
  useGetCartQuery,
  useUpdateCartItemMutation,
} from "../app/ApiSlice";
import { useParams } from "react-router-dom";
// import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";

export const Cart = () => {
  const { id } = useParams();
  const { data, isLoading, error } = useGetCartQuery(id, { skip: !id });
  const [deleteItemFromCart] = useDeleteItemFromCartMutation();
  const [updateCartItem] = useUpdateCartItemMutation();

  if (!id) return <p className="text-center py-6">no id cart...</p>;

  if (isLoading) {
    return <p className="text-center py-6">Loading cart...</p>;
  }

  if (error) {
    return <p className="text-center py-6 text-red-500">Failed to load cart</p>;
  }

  const cart = data?.cartData || {};
  const items = cart?.items || [];

  if (!cart || items.length === 0) {
    return <p className="text-center py-8 text-lg">Your cart is empty 🛒</p>;
  }

  const handleRemove = async (productId) => {
    try {
      await deleteItemFromCart({ userId: id, productId }).unwrap();
      toast.success("Item removed successfully 🗑️");
    } catch (err) {
      toast.error("Failed to remove item ❌");
      console.error(err);
    }
  };

  const handleUpdateQuantity = async (productId, newQty) => {
    if (newQty < 1) return; // prevent going below 1

    try {
      await updateCartItem({
        userId: id,
        productId,
        quantity: newQty,
      }).unwrap();
      toast.success("Quantity updated ✅");
    } catch (err) {
      toast.error("Error updating quantity ❌");
      console.error("Error updating quantity:", err);
    }
  };

  return (
    <>
      {/* Global toaster */}
      {/* <Toaster position="top-right" reverseOrder={false} /> */}

      <section className="w-full py-12 px-6 md:px-12 bg-gray-50 min-h-screen">
        <div className="w-full max-w-5xl mx-auto">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-gray-800 mb-6 text-center">
            Your Cart
          </h2>

          {/* Cart Table */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-[#f195b2] text-white">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={i} className="border-b">
                    <td className="p-4 flex items-center gap-3">
                      {item.productId?.image && (
                        <img
                          src={item.productId.image}
                          alt={item.productId.name}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                      )}
                      <span className="font-semibold">
                        {item.productId?.name}
                      </span>
                    </td>
                    <td className="p-4 text-gray-700">₹{item.price}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(
                              item.productId._id,
                              item.quantity - 1
                            )
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
                        >
                          <img
                            src="/images/newicons/minus.png"
                            alt="minus"
                            className="w-4 h-4"
                          />
                        </button>

                        <span className="text-lg font-medium">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            handleUpdateQuantity(
                              item.productId._id,
                              item.quantity + 1
                            )
                          }
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
                        >
                          <img
                            src="/images/newicons/plus.png"
                            alt="plus"
                            className="w-4 h-4"
                          />
                        </button>
                      </div>
                    </td>
                    <td className="p-4 text-gray-700">
                      ₹{item.price * item.quantity}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleRemove(item.productId._id)}
                        className="hover:cursor-pointer"
                      >
                        <img
                          src="/images/newicons/deleteButton.png"
                          alt="delete"
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cart Summary */}
          <div className="mt-6 flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-800">
              Total Amount: ₹{cart.totalAmount}
            </h3>
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                cart.status === "active"
                  ? "bg-green-100 text-green-600"
                  : "bg-blue-100 text-blue-600"
              }`}
            >
              Status: {cart.status}
            </span>
          </div>

          {/* Checkout Button */}
          <div className="mt-6 text-right">
            <button className="bg-[#f195b2] text-white px-6 py-2 rounded-lg shadow hover:bg-[#e07a9b] transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
