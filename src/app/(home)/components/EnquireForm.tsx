"use client";

import { useEffect, useRef, useState } from "react";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";



interface FormData {
  name: string;
  email: string;
  phone: string;
}

const EnquiryForm: React.FC = () => {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const itiRef = useRef<any>(null);

  useEffect(() => {
    if (!inputRef.current) return;

    itiRef.current = intlTelInput(inputRef.current, {
      initialCountry: "in",
      separateDialCode: true,
    });

    return () => {
      itiRef.current?.destroy();
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = itiRef.current?.getNumber();
    console.log({ ...form, phone: phoneNumber });
    alert("Form submitted!");
  };

  return (
    <div className="flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white shadow-xl rounded-xl p-8 space-y-6"
      >
        {/* Name */}
        <div>
          <label className="block mb-2 font-normal text-black">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full text-black font-normal text-sm border border-gray-400 rounded-md px-4 py-3 focus:ring-1 focus:ring-gray-500 outline-none"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-normal text-black">
            Email Id <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full text-black font-normal text-sm border border-gray-400 rounded-md px-4 py-3 focus:ring-1 focus:ring-gray-500 outline-none"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2 font-normal text-black">
            Phone No <span className="text-red-500">*</span>
          </label>
          <div className="w-full phoneNumberInput">
            <input
                ref={inputRef}
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full text-black font-normal text-sm border border-gray-400 rounded-md px-4 py-3 focus:ring-1 focus:ring-gray-500 outline-none"
            />
          </div>
        </div>

        <div className="flex justify-center">
            {/* Button */}
            <button
            type="submit"
            className="min-w-52 bg-[#b3003e] hover:bg-[#b3003e] text-white font-bold py-3 rounded-md transition"
            >
            Enquire Now
            </button>
        </div>
      </form>
    </div>
  );
};

export default EnquiryForm;
