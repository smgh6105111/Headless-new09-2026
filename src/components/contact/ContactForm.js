"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setStatus("loading");

    try {
      // We will point this to your WordPress REST API endpoint
      const response = await fetch(
        "http://localhost:10022/wp-json/iporthome/v1/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      if (response.ok) {
        setStatus("success");
        reset(); // Clear the form
      } else {
        throw new Error("Failed to send");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-[#0b1329] p-8 rounded-2xl border border-[#1e293b] shadow-xl relative overflow-hidden">
      {/* Glow background accent */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-ip-primary/10 rounded-full blur-3xl pointer-events-none" />

      <h3 className="text-2xl !text-white font-bold mb-6">Get in Touch</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Name
          </label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            className={`w-full bg-[#1e293b] border ${errors.name ? "border-red-500" : "border-transparent"} rounded-lg p-3 !text-white focus:border-ip-primary outline-none transition-all`}
            placeholder="Your Name"
          />
          {errors.name && (
            <span className="text-red-500 text-xs mt-1">
              {errors.name.message}
            </span>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Email
          </label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
            type="email"
            className={`w-full bg-[#1e293b] border ${errors.email ? "border-red-500" : "border-transparent"} rounded-lg p-3 !text-white focus:border-ip-primary outline-none transition-all`}
            placeholder="email@example.com"
          />
          {errors.email && (
            <span className="text-red-500 text-xs mt-1">
              {errors.email.message}
            </span>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">
            Message
          </label>
          <textarea
            {...register("message", { required: "Message cannot be empty" })}
            rows="4"
            className={`w-full bg-[#1e293b] border ${errors.message ? "border-red-500" : "border-transparent"} rounded-lg p-3 !text-white focus:border-ip-primary outline-none transition-all`}
            placeholder="How can I help you?"
          />
          {errors.message && (
            <span className="text-red-500 text-xs mt-1">
              {errors.message.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === "loading"}
          className={`w-full py-3 rounded-lg font-bold transition-all ${
            status === "loading"
              ? "bg-gray-700 cursor-not-allowed text-gray-400"
              : "bg-ip-primary text-black hover:shadow-[0_0_20px_rgba(var(--ip-primary-rgb),0.5)]"
          }`}
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {/* Status Feedback Messages */}
        {status === "success" && (
          <p className="text-green-400 text-center text-sm font-medium mt-4 bg-green-950/30 py-2 rounded-lg border border-green-800/50">
            ✓ Message sent successfully!
          </p>
        )}
        {status === "error" && (
          <p className="text-red-400 text-center text-sm font-medium mt-4 bg-red-950/30 py-2 rounded-lg border border-red-800/50">
            ✕ Failed to send message. Please try again.
          </p>
        )}
      </form>
    </div>
  );
}
