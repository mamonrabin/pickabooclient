
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/src/assets/logo/logo.svg";

import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,

} from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { BsInstagram, BsTwitter, BsYoutube } from "react-icons/bs";

const companyLinks = [
  { name: "About Us", href: "/details/about-us" },
  { name: "Privacy Policy", href: "/details/privacy-policy" },
  { name: "Terms & Conditions", href: "/details/terms-and-conditions" },
  { name: "Return Policy", href: "/details/return-policy" },
  { name: "Order Policy", href: "/details/order-policy" },
  { name: "Shipping", href: "#" },
];

const quickLinks = [
  { name: "Why Shop With Us", href: "#" },
  { name: "Customer Support", href: "#" },
  { name: "Our Store", href: "#" },
  { name: "FAQ", href: "#" },
  { name: "Payment Methods", href: "#" },
];

const socialLinks = [
  { icon: FaFacebook, href: "#", label: "Facebook" },
  { icon: BsInstagram, href: "#", label: "Instagram" },
  { icon: BsTwitter, href: "#", label: "Twitter" },
  { icon: BsYoutube, href: "#", label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="bg-[#002F67] text-white">

      {/* MAIN FOOTER */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]
          gap-10 lg:gap-12 py-12 lg:py-14">

          {/* COMPANY INFORMATION */}
          <div>
            <Link href="/" className="inline-flex">
              <Image
                src={logo}
                alt="Company Logo"
                width={125}
                height={50}
                priority
                className="object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-[13px] leading-6
              text-blue-100/65 mt-5 max-w-[280px]">
              Silver Water Technologies Bangladesh Limited.
              Discover quality electronics, appliances and
              lifestyle products at the best value.
            </p>

            {/* CONTACT INFORMATION */}
            <div className="mt-6 space-y-4">

              <div className="flex items-start gap-3 group">
                <MapPin
                  size={17}
                  className="text-blue-300 shrink-0 mt-0.5"
                />
                <p className="text-[12px] leading-5
                  text-blue-100/75">
                  Mirpur-1, Dhaka-1206, Bangladesh
                </p>
              </div>

              <a
                href="tel:+8801746770324"
                className="flex items-center gap-3
                  text-[12px] text-blue-100/75
                  hover:text-white transition-colors"
              >
                <Phone size={16} className="text-blue-300" />
                +8801746770324
              </a>

              <a
                href="mailto:almamon757@gmail.com"
                className="flex items-center gap-3
                  text-[12px] text-blue-100/75
                  hover:text-white transition-colors"
              >
                <Mail size={16} className="text-blue-300" />
                almamon757@gmail.com
              </a>

            </div>
          </div>

          {/* COMPANY LINKS */}
          <div>
            <h3 className="text-[14px] font-semibold
              tracking-wide mb-6">
              Our Company
            </h3>

            <ul className="space-y-3.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2
                      w-fit text-[12px] text-blue-100/65
                      hover:text-white transition-all duration-200"
                  >
                    <span className="h-1 w-1 rounded-full
                      bg-blue-300/50 group-hover:bg-blue-300
                      transition-colors" />

                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-[14px] font-semibold
              tracking-wide mb-6">
              Customer Support
            </h3>

            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2
                      w-fit text-[12px] text-blue-100/65
                      hover:text-white transition-all duration-200"
                  >
                    <span className="h-1 w-1 rounded-full
                      bg-blue-300/50 group-hover:bg-blue-300
                      transition-colors" />

                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-[14px] font-semibold
              tracking-wide">
              Stay Connected
            </h3>

            <p className="text-[12px] text-blue-100/65
              leading-6 mt-3 max-w-[280px]">
              Get the latest updates, exclusive offers
              and exciting deals delivered to your inbox.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex items-center
                border border-white/20 rounded-lg
                p-1 bg-white/[0.06]
                focus-within:border-blue-300
                transition-colors"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full min-w-0 bg-transparent
                  outline-none border-none px-3 py-2
                  text-[12px] text-white
                  placeholder:text-blue-100/40"
              />

              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="shrink-0 h-9 w-10 rounded-md
                  bg-[#2874DC] hover:bg-[#4389EB]
                  flex items-center justify-center
                  transition-colors"
              >
                <ArrowRight size={17} />
              </button>
            </form>

            {/* SOCIAL LINKS */}
            <div className="mt-7">
              <p className="text-[11px] font-medium
                text-blue-100/60 mb-3">
                FOLLOW US
              </p>

              <div className="flex items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <Link
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="h-9 w-9 rounded-lg
                        border border-white/15
                        flex items-center justify-center
                        text-blue-100/70
                        hover:text-white hover:bg-[#2874DC]
                        hover:border-[#2874DC]
                        transition-all duration-300"
                    >
                      <Icon size={16} />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        

      </div>
    </footer>
  );
};

export default Footer;
