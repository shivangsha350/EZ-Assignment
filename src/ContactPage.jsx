import React, { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 Email validation
  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // 🔹 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const { name, email, phone, message } = formData;

    // Front-end validation
    if (!name || !email || !message) {
      setErrorMsg("Please fill in all required fields (*)");
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMsg("Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        console.log("✅ Success:", data);
        setSuccessMsg("Form Submitted Successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12 overflow-hidden">
      {/* 🌸 Decorative Mandalas */}
      <img
        src="/LeftMandala.png"
        alt="Left Mandala"
        className="absolute bottom-0 left-0 w-64 md:w-80 opacity-80 -z-10"
      />
      <img
        src="/RightMandala.png"
        alt="Right Mandala"
        className="absolute top-0 right-0 w-48 md:w-72 opacity-80"
      />

      {/* 📝 Left Text */}
      <div className="w-full md:w-1/2 text-gray-800 mt-10 md:mt-0">
        <p className="text-lg leading-relaxed mb-4">
          Whether you have an idea, a question, or simply want to explore how we can work together, we’re just a message away.
        </p>
        <p className="text-lg mb-4">Let’s catch up over coffee.</p>
        <p className="text-lg">Great stories always begin with a good conversation.</p>
      </div>

      {/* 📬 Right Form */}
      <div className="w-full md:w-1/2 mt-5 md:mt-0 flex flex-col items-start">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
          Join the Story
        </h2>
        <p className="text-gray-700 mb-8">
          Ready to bring your vision to life? Let’s talk.
        </p>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name*"
            className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-orange-400 bg-white/80"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email*"
            className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-orange-400 bg-white/80"
          />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-orange-400 bg-white/80"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message*"
            rows="4"
            className="p-3 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-orange-400 bg-white/80"
          ></textarea>

          {/* ✅ Success & Error Messages */}
          {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}
          {successMsg && <p className="text-green-600 text-sm">{successMsg}</p>}

          <button
            type="submit"
            disabled={loading}
            className="self-center md:self-start bg-orange-500 text-white px-8 py-2 w-20 rounded-full shadow-md hover:bg-orange-600 transition disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>

        {/* 📧 Contact Info */}
        <div className="flex flex-col md:flex-row items-center md:items-end gap-3 mt-6 md:mt-8 text-sm md:text-base">
          <a
            href="mailto:vermita@vamanfilms.co.in"
            className="text-[#cc3300] font-semibold hover:underline"
          >
            vermita@vamanfilms.co.in
          </a>
          <span className="text-[#cc3300] font-semibold md:ml-4">
            +91 98736 84567
          </span>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
