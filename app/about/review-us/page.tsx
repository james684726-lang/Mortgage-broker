"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  MapPin,
  Mail,
  Image,
  Star,
  Upload,
} from "lucide-react";
import { submitForm, type SubmitResult } from "@/lib/forms";
import { FormStatus } from "@/components/FormStatus";

export default function Page() {
  const [name, setName] = useState("");
  const [cityState, setCityState] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [ratingError, setRatingError] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    if (rating === 0) {
      setRatingError(true);
      return;
    }
    setLoading(true);
    // Sends only to the configured endpoint (see lib/forms.ts). A success
    // message is shown only if the endpoint accepts the submission.
    const res = await submitForm("review", {
      name,
      cityState,
      email,
      rating: String(rating),
      photo,
    });
    setLoading(false);
    setResult(res);
    if (res.status === "sent") {
      setName("");
      setCityState("");
      setEmail("");
      setPhoto(null);
      setRating(0);
    }
  };

  const MAX_PHOTO_MB = 5;
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file.");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) {
      setPhotoError(`Please choose an image smaller than ${MAX_PHOTO_MB} MB.`);
      e.target.value = "";
      return;
    }
    setPhoto(file);
  };

  return (
    <div>
      <section className="w-full bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-6 sm:p-8 md:p-10">
              {/* Header */}
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-[#1D87A1]">
                  Review Us
                </h2>
                <p className="text-gray-500 text-sm mt-2">
                  Thank you for taking the time to leave your review!
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <User size={16} /> Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                {/* City, State */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <MapPin size={16} /> Your City, State
                  </label>
                  <input
                    type="text"
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    placeholder="New York, NY"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <Mail size={16} /> Your Email (for verification only, will not be displayed on site)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition"
                    required
                  />
                </div>

                {/* Photo Upload */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <Image size={16} /> Upload your photo. Personalize it. (optional)
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="cursor-pointer px-4 py-2 bg-[#1D87A1]/10 border border-[#1D87A1]/30 rounded-xl text-[#1D87A1] text-sm font-medium hover:bg-[#1D87A1]/20 transition flex items-center gap-2">
                      <Upload size={16} />
                      Browse
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                    {photo && (
                      <span className="text-sm text-gray-500 truncate max-w-[150px]">
                        {photo.name}
                      </span>
                    )}
                  </div>
                  {photoError && (
                    <p role="alert" className="text-xs text-red-600">
                      {photoError}
                    </p>
                  )}
                </div>

                {/* Star Rating */}
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-[#1D87A1]">
                    <Star size={16} /> How would you rate our service?
                  </label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => {
                          setRating(star);
                          setRatingError(false);
                        }}
                        aria-label={`${star} star${star > 1 ? "s" : ""}`}
                        aria-pressed={rating === star}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 focus:outline-none"
                      >
                        <Star
                          size={28}
                          className={`transition-colors ${
                            (hoverRating || rating) >= star
                              ? "fill-[#FBBF24] text-[#FBBF24]"
                              : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-sm text-gray-500">
                      {rating > 0 && `${rating} / 5`}
                    </span>
                  </div>
                  {ratingError && (
                    <p role="alert" className="text-xs text-red-600">
                      Please select a rating.
                    </p>
                  )}
                </div>

                {/* Disclaimer – describes only what this form collects (no phone number) */}
                <div className="text-xs text-gray-400 leading-relaxed border-t border-gray-100 pt-4 mt-4">
                  By providing your email and clicking "Submit" you agree to
                  our Terms of Service and Privacy Policy. Your email address is
                  used only to verify your review and will not be displayed on
                  the site.
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="w-full py-3 bg-[#1D87A1] text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit"
                  )}
                </motion.button>
              </form>

              {/* Result message (success only when actually sent) */}
              <FormStatus
                result={result}
                successText="Thank you! Your review has been submitted."
                className="mt-4"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}