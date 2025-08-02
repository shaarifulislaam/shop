import React from "react";
import { useSelector } from "react-redux";
import { selectOrderById } from "../store/orderSlice";
import { RootState } from "../store";
import { format } from "date-fns";
import { CartItem } from "../store/cartSlice";

interface OrderDetailProps {
  orderId: string;
  onClose: () => void;
}

const OrderDetail: React.FC<OrderDetailProps> = ({ orderId, onClose }) => {
  const order = useSelector((state: RootState) =>
    selectOrderById(state, orderId)
  );

  if (!order) return <div className="p-4">Order not found.</div>;

  const totalItems = order.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="max-w-2xl mx-auto bg-white text-black shadow rounded p-6">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-2xl font-bold mb-1">Order #{order.id}</h3>
          <p className="text-sm text-gray-600">
            Placed on {format(new Date(order.createdAt), "PPP p")}
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-2xl font-bold text-gray-500 hover:text-gray-800"
          aria-label="Close"
        >
          ×
        </button>
      </div>

      <div className="mt-4 space-y-2">
        <p>
          <strong>Customer:</strong> {order.fullName}
        </p>
        <p>
          <strong>Phone:</strong> {order.phone}
        </p>
        <p>
          <strong>Address:</strong> {order.address}
        </p>
        <p>
          <strong>Total Items:</strong> {totalItems}
        </p>
        <p>
          <strong>Total Amount:</strong> {order.total.toFixed(2)}
        </p>
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">Items</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-2 py-1 text-left">Product</th>
                <th className="px-2 py-1 text-right">Qty</th>
                <th className="px-2 py-1 text-right">Price</th>
                <th className="px-2 py-1 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((it: CartItem) => {
                const quantity = it.quantity;
                const price = it.price;
                const subtotal = price * quantity;

                return (
                  <tr key={it.id}>
                    <td className="px-2 py-1">{it.title}</td>
                    <td className="px-2 py-1 text-right">{quantity}</td>
                    <td className="px-2 py-1 text-right">{price.toFixed(2)}</td>
                    <td className="px-2 py-1 text-right">
                      {subtotal.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
