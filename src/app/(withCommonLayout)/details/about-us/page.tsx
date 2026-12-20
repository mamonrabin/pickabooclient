
import React from "react";

const Page = () => {
  return (
    <main className="Container mx-auto px-4 py-10 md:py-14 bg-white">

      <div className="max-w-5xl mx-auto space-y-10 text-[#262626]">

        {/* ABOUT US */}
        <section>
          <h2 className="text-center text-xl md:text-2xl font-semibold">
            ABOUT US
          </h2>

          <div className="mt-6 space-y-4 text-[13px] md:text-sm
            leading-7 text-gray-600 text-justify">
            <p>
              Pickaboo.com is a leading online one-stop shopping
              destination in Bangladesh. Our journey began in 2016
              with a special focus on Consumer Electronics,
              Smartphones, Gadgets, Mobile Phones, Computer
              Accessories, Lifestyle Essentials, and more.
            </p>

            <p>
              Since Titasweb inception, with the mantra
              Delivering Happiness, we have served millions of
              customers across the country, offering authentic
              products with official warranty.
            </p>

            <p>
              Pickaboo has official brand partnerships with over
              500 local and global vendors, with a commitment to
              delivering quality products at affordable prices.
              Our customer-friendly return and refund facilities,
              multiple payment options and Express Delivery
              service make online shopping convenient.
            </p>
          </div>
        </section>

        {/* MAKE THE BEST CHOICE */}
        <section>
          <h2 className="text-center text-xl md:text-2xl font-semibold">
            MAKE THE BEST CHOICE
          </h2>

          <div className="mt-6 space-y-4 text-[13px] md:text-sm
            leading-7 text-gray-600">
            <p className="font-medium text-[#262626]">
              Always Shop Authentic with Pickaboo!
            </p>

            <p>
              Our core value and mission are to Deliver Happiness
              by combining authentic products, intelligent
              logistics and customer-first service.
            </p>

            <ul className="list-disc pl-5 space-y-2 marker:text-[#2874DC]">
              <li>
                Experience a one-stop online electronics shopping platform.
              </li>
              <li>
                Enjoy exclusive deals and flexible payment options.
              </li>
              <li>
                Shop products from trusted local and global brands.
              </li>
              <li>
                Experience convenient and fast delivery services.
              </li>
              <li>
                Enjoy easy return and refund facilities.
              </li>
              <li>
                Get warranty facilities on eligible products.
              </li>
              <li>
                Enjoy flexible payment plans with major banks.
              </li>
            </ul>
          </div>
        </section>

        {/* GET IN TOUCH */}
        <section>
          <h2 className="text-center text-xl md:text-2xl font-semibold">
            GET IN TOUCH
          </h2>

          <div className="mt-6 space-y-4 text-[13px] md:text-sm
            leading-7 text-gray-600">
            <p>
              Feel free to reach out to us any time through
              whichever channel is most convenient.
            </p>

            <ul className="list-disc pl-5 space-y-2 marker:text-[#2874DC]">
              <li>Hotline: +880 1746770324 (10:00 AM - 8:00 PM)</li>
              <li>
                Connect with us on LinkedIn, Facebook, Instagram
                and WhatsApp.
              </li>
              <li>
                Live chat on titaswebs.vercel.app for product
                suggestions, queries or concerns.
              </li>
              <li>Email: support@titawebs.com</li>
              <li>
                Our customer support team may contact you after
                your purchase to collect feedback.
              </li>
            </ul>
          </div>
        </section>

        {/* DELIVERY */}
        <section>
          <h2 className="text-center text-xl md:text-2xl font-semibold">
            EXPERIENCE THE FASTEST PRODUCT DELIVERY
          </h2>

          <div className="mt-6 space-y-4 text-[13px] md:text-sm
            leading-7 text-gray-600">
            <p>
              We aim to make your online shopping experience
              convenient and seamless with multiple product
              delivery and collection options.
            </p>

            <ul className="list-disc pl-5 space-y-2 marker:text-[#2874DC]">
              <li>
                Express Delivery ensures same-day delivery for
                eligible products in the Dhaka Metro region.
              </li>
              <li>
                Click & Collect allows you to pick up your
                products directly from our office.
              </li>
            </ul>
          </div>
        </section>

        {/* SECURE CHECKOUT */}
        <section>
          <h2 className="text-center text-xl md:text-2xl font-semibold">
            SECURE CHECKOUT
          </h2>

          <div className="mt-6 text-[13px] md:text-sm
            leading-7 text-gray-600">
            <p>
              When shopping at Pickaboo.com, we want our customers
              to feel safe and at ease. Our payment gateway uses
              SSL encryption and security technology to help
              protect personal information and provide a secure
              online shopping experience.
            </p>
          </div>
        </section>

      </div>
    </main>
  );
};

export default Page;
