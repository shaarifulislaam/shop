"use client";
import React, { useState } from "react";
import OrderList from "@/components/OrderList";
import OrderDetail from "@/components/OrderDetail";

const OrdersPage: React.FC = () => {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  return (
    <div className="p-6">
      <OrderList onSelect={setSelectedOrderId} />

      {selectedOrderId && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
          <div className="bg-white text-black rounded shadow w-full max-w-3xl relative">
            <OrderDetail
              orderId={selectedOrderId}
              onClose={() => setSelectedOrderId(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
