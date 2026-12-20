
import React from "react";
import { ShoppingBag, Truck, Gift, ShieldCheck } from "lucide-react";
import DiscountCode from "./DiscountCode";
import DropCartItems from "./DropCartItems";

const OrderSummary = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#002F67]/5 text-[#002F67]">
            <ShoppingBag size={20} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[#002F67]">
              Order Summary
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Review your order details
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#1B5DD5]/5 px-3 py-1 text-xs font-medium text-[#1B5DD5]">
          Your Cart
        </span>
      </div>

      {/* Discount Code */}
      <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
        <DiscountCode />
      </div>

      {/* Cart Items */}
      <div className="border-b border-gray-100 px-5 py-4 sm:px-6">
        <DropCartItems />
      </div>

      {/* Price Details */}
      <div className="px-5 py-5 sm:px-6">
        <h3 className="mb-4 text-sm font-semibold text-gray-800">
          Price Details
        </h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Subtotal (3 items)</span>
            <span className="font-medium text-gray-800">৳ 5,233</span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <span className="flex items-center gap-2">
              <Truck size={15} />
              Shipping
            </span>
            <span className="font-medium text-green-600">Free</span>
          </div>

          <div className="border-t border-dashed border-gray-200 pt-3">
            <div className="flex items-center justify-between">
              <span className="text-base font-semibold text-[#002F67]">
                Total Amount
              </span>
              <span className="text-xl font-bold text-[#1B5DD5]">
                ৳ 5,233
              </span>
            </div>
          </div>
        </div>

        {/* Reward Points */}
        <div className="mt-5 flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50/60 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#1B5DD5] shadow-sm">
            <Gift size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#002F67]">
              Earn 102 Reward Points
            </p>
            <p className="mt-1 text-xs leading-5 text-gray-500">
              Complete your purchase and earn points. Applicable to registered
              customers. Points may vary when logged in.
            </p>
          </div>
        </div>

        {/* Secure Checkout */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
          <ShieldCheck size={15} className="text-green-600" />
          Secure and safe checkout
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
