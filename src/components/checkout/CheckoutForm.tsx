
"use client";

import { districtList } from "@/src/api/allDistictApi";
import Image from "next/image";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, MapPin, User, Phone, CreditCard } from "lucide-react";

import cod from "@/src/assets/payment/cod.svg";
import card from "@/src/assets/payment/online-payment.svg";
import bkash from "@/src/assets/payment/bkash.png";
import Link from "next/link";

type CheckoutFormValues = {
  name: string;
  number: string;
  city: string;
  thana: string;
  address: string;
  message?: string;
  paymentMethod: string;
  condition: boolean;
};

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 hover:border-[#002F67]/40 focus:border-[#1B5DD5] focus:ring-2 focus:ring-[#1B5DD5]/10";

const CheckoutForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>();

  const [loading, setLoading] = useState(false);

  const selectedPayment = watch("paymentMethod");

  const onSubmit = async (data: CheckoutFormValues) => {
    setLoading(true);

    try {
      console.log("Checkout Data:", data);

      // Add your order creation API here.
    } catch (error) {
      console.error("Checkout error:", error);
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    {
      value: "CashOnDelivery",
      label: "Cash On Delivery",
      image: cod,
      alt: "Cash on delivery",
    },
    {
      value: "bkash",
      label: "bKash",
      image: bkash,
      alt: "bKash",
    },
    {
      value: "card",
      label: "Online Payment",
      image: card,
      alt: "Online payment",
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#002F67]/5 text-[#002F67]">
            <MapPin size={20} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[#002F67]">
              Shipping Address
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Enter your delivery information
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-6 px-5 py-5 sm:px-6">
          {/* Personal Information */}
          <section className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
              <User size={16} className="text-[#1B5DD5]" />
              Personal Information
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <input
                  {...register("name", {
                    required: "Full name is required",
                    minLength: {
                      value: 3,
                      message: "Name must be at least 3 characters",
                    },
                  })}
                  type="text"
                  placeholder="Your Full Name *"
                  autoComplete="name"
                  className={inputClass}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Phone
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    {...register("number", {
                      required: "Mobile number is required",
                      pattern: {
                        value: /^(?:\+?88)?01[3-9]\d{8}$/,
                        message: "Enter a valid Bangladesh mobile number",
                      },
                    })}
                    type="tel"
                    placeholder="01XXXXXXXXX *"
                    autoComplete="tel"
                    className={`${inputClass} pl-9`}
                  />
                </div>
                {errors.number && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.number.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Delivery Information */}
          <section className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
              <MapPin size={16} className="text-[#1B5DD5]" />
              Delivery Information
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <select
                  {...register("city", {
                    required: "Please select your district",
                  })}
                  className={inputClass}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select District *
                  </option>

                  {districtList.map((district) => (
                    <option key={district} value={district.toLowerCase()}>
                      {district}
                    </option>
                  ))}
                </select>

                {errors.city && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div>
                <input
                  {...register("thana", {
                    required: "Thana is required",
                  })}
                  type="text"
                  placeholder="Enter Thana / Upazila *"
                  className={inputClass}
                />

                {errors.thana && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.thana.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <input
                {...register("address", {
                  required: "Delivery address is required",
                  minLength: {
                    value: 5,
                    message: "Please enter a complete address",
                  },
                })}
                type="text"
                placeholder="House no / Building / Street / Area *"
                autoComplete="street-address"
                className={inputClass}
              />

              {errors.address && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.address.message}
                </p>
              )}
            </div>

            <div>
              <textarea
                {...register("message")}
                placeholder="Special Note (Optional)"
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>
          </section>

          {/* Payment Method */}
          <section className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
              <CreditCard size={16} className="text-[#1B5DD5]" />
              Payment Method
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {paymentMethods.map((method) => {
                const isSelected = selectedPayment === method.value;

                return (
                  <label
                    key={method.value}
                    className={`relative flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all duration-200 hover:border-[#1B5DD5] ${
                      isSelected
                        ? "border-[#1B5DD5] bg-[#1B5DD5]/5 ring-1 ring-[#1B5DD5]"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <input
                      {...register("paymentMethod", {
                        required: "Please select a payment method",
                      })}
                      type="radio"
                      value={method.value}
                      className="sr-only"
                    />

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white">
                      <Image
                        src={method.image}
                        alt={method.alt}
                        width={36}
                        height={36}
                        className="h-8 w-8 object-contain"
                      />
                    </div>

                    <span className="flex-1 text-sm font-medium text-gray-700">
                      {method.label}
                    </span>

                    {isSelected && (
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-[#1B5DD5]"
                      />
                    )}
                  </label>
                );
              })}
            </div>

            {errors.paymentMethod && (
              <p className="text-xs text-red-500">
                {errors.paymentMethod.message}
              </p>
            )}
          </section>

          {/* Terms and Conditions */}
          <section>
            <div className="flex items-start gap-2">
              <input
                {...register("condition", {
                  required: "Please accept the terms and conditions",
                })}
                type="checkbox"
                id="condition"
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#1B5DD5]"
              />

              <label
                htmlFor="condition"
                className="cursor-pointer text-xs leading-6 text-gray-600 sm:text-sm"
              >
                I agree to the{" "}
                <Link
                  href="details/terms-and-conditions"
                 
                  className="font-medium text-[#1B5DD5] hover:underline"
                >
                  Terms & Conditions
                </Link>
                {" "}and{" "}
                <Link
                  href="/details/privacy-policy"
                 
                  className="font-medium text-[#1B5DD5] hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </label>
            </div>

            {errors.condition && (
              <p className="mt-1 text-xs text-red-500">
                {errors.condition.message}
              </p>
            )}
          </section>
        </div>

        {/* Submit Section */}
        <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4 shadow-[0_-4px_15px_rgba(0,0,0,0.04)] sm:px-6 md:static md:shadow-none">
          <div className="md:hidden">
            <p className="text-[11px] text-gray-500">Total Amount</p>
            <p className="text-lg font-bold text-[#002F67]">
              ৳ 253,838
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#002F67] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1B5DD5] disabled:cursor-not-allowed disabled:opacity-60 md:w-full"
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            )}

            {loading ? "Processing Order..." : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
