// components/OrderList.tsx
import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { selectOrders } from "../store/orderSlice";
import { format } from "date-fns";

interface OrderListProps {
  onSelect: (orderId: string) => void;
}

const OrderList: React.FC<OrderListProps> = ({ onSelect }) => {
  const orders = useSelector(selectOrders);

  const enhanced = useMemo(
    () =>
      orders.map((o) => {
        const totalItems = o.items.reduce((sum, i) => sum + i.quantity, 0);
        return {
          ...o,
          totalItems,
        };
      }),
    [orders]
  );

  if (!orders.length) return <div className="p-4">No orders placed yet.</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Order List</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-black">
              <th className="px-3 py-2 text-left">Order ID</th>
              <th className="px-3 py-2 text-left">Customer Name</th>
              <th className="px-3 py-2 text-right">Total Items</th>
              <th className="px-3 py-2 text-right">Total Amount</th>
              <th className="px-3 py-2 text-left">Order Date</th>
            </tr>
          </thead>
          <tbody>
            {enhanced.map((o) => (
              <tr
                key={o.id}
                className="hover:bg-gray-50 hover:text-black cursor-pointer"
                onClick={() => onSelect(o.id)}
              >
                <td className="px-3 py-2">{o.id}</td>
                <td className="px-3 py-2">{o.fullName}</td>
                <td className="px-3 py-2 text-right">{o.totalItems}</td>
                <td className="px-3 py-2 text-right">{o.total.toFixed(2)}</td>
                <td className="px-3 py-2">
                  {format(new Date(o.createdAt), "PPP p")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderList;
