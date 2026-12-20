
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import product from "@/src/assets/products/a1.jpg";
import { Star, MessageSquareText, X } from "lucide-react";
import Image from "next/image";

const ReviewBox = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const [title, setTitle] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!rating) return;

    const reviewData = {
      rating,
      title,
      feedback,
    };

    console.log("Review Submitted:", reviewData);

    // Connect your review submission API here.
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group inline-flex items-center gap-2 rounded-lg bg-[#1B5DD5] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#002F67] hover:shadow-md active:scale-95"
        >
          <Star size={15} className="transition-transform group-hover:rotate-12" />
          Rate Product
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] max-w-xl! overflow-y-auto rounded-2xl border-0 bg-white p-0 shadow-2xl [&>button]:right-4 [&>button]:top-4 [&>button]:rounded-full [&>button]:bg-gray-100 [&>button]:p-2 [&>button]:text-gray-600">
        {/* Header */}
        <div className="relative overflow-hidden bg-[#002F67] px-6 py-6 text-white">
          <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full border-[25px] border-white/5" />
          <div className="absolute -bottom-16 right-20 h-32 w-32 rounded-full bg-[#1B5DD5]/30 blur-2xl" />

          <div className="relative">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <MessageSquareText size={21} />
            </div>

            <DialogTitle className="text-xl font-bold text-white">
              Share Your Experience
            </DialogTitle>

            <DialogDescription className="mt-1 text-sm text-blue-100">
              Your feedback helps other customers make better decisions.
            </DialogDescription>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {/* Product Information */}
          <div className="flex gap-4 rounded-xl border border-gray-100 bg-gray-50/70 p-3">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-white p-2">
              <Image
                src={product}
                alt="Haier television"
                width={100}
                height={100}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex min-w-0 flex-col justify-center">
              <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-[#002F67] sm:text-base">
                Haier 65 Inch Bezel-Less HQLED 4K UHD Google TV
              </h3>

              <p className="mt-2 text-xs text-gray-500">
                Brand: <span className="font-medium text-gray-700">Haier</span>
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Sold by:{" "}
                <span className="font-medium text-gray-700">
                  Haier Bangladesh
                </span>
              </p>
            </div>
          </div>

          {/* Review Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Rating */}
            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                How would you rate this product?
              </h3>

              <div className="mt-3 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="rounded p-0.5 transition-transform duration-200 hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5DD5]"
                    >
                      <Star
                        size={28}
                        className={`transition-colors duration-200 ${
                          star <= (hoverRating || rating)
                            ? "fill-[#FFB800] text-[#FFB800]"
                            : "fill-gray-100 text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <span className="ml-1 text-xs font-medium text-gray-500">
                  {rating === 0
                    ? "Select rating"
                    : ["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
                </span>
              </div>

              {!rating && (
                <p className="mt-2 text-xs text-gray-400">
                  Select a star rating to continue.
                </p>
              )}
            </div>

            {/* Review Title */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Review Title
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                maxLength={100}
                placeholder="Give your review a title"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-[#1B5DD5] focus:ring-2 focus:ring-[#1B5DD5]/10"
              />
            </div>

            {/* Feedback */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-800">
                Your Feedback
              </label>

              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                required
                minLength={10}
                maxLength={1000}
                rows={4}
                placeholder="What did you like or dislike about this product?"
                className="w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-[#1B5DD5] focus:ring-2 focus:ring-[#1B5DD5]/10"
              />

              <p className="mt-1 text-right text-[11px] text-gray-400">
                {feedback.length}/1000 characters
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!rating || !title.trim() || feedback.trim().length < 10}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#002F67] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1B5DD5] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <MessageSquareText size={17} />
              Submit Your Review
            </button>

            <p className="text-center text-[11px] text-gray-400">
              Your honest feedback makes our shopping community better.
            </p>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewBox;
