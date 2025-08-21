'use client';
import React, { useState, useEffect, useRef } from "react";

export const ContactUs = (): JSX.Element => {
  const contactData = [
    { id: 0, title: "First Name" },
    { id: 1, title: "Last Name" },
    { id: 2, title: "Email" },
    { id: 3, title: "Phone" },
    { id: 4, title: "What Can We Help You ?" },
  ];

  const [formData, setFormData] = useState({
    "First Name": "",
    "Last Name": "",
    "Email": "",
    "Phone": "",
    "What Can We Help You ?": "",
  });

  const [isVerified, setIsVerified] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  // Load reCAPTCHA script once
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoadCallback&render=explicit';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // @ts-ignore
    window.onRecaptchaLoadCallback = () => {
      // @ts-ignore
      window.grecaptcha.render('recaptcha-container', {
        sitekey: '6LeCW34rAAAAABabZeKD82MGoMzYf3mq3aOh1gvn',
        callback: () => setIsVerified(true),
      });
    };
  }, []);

  // Add a helper to check if all fields are filled
  const allFieldsFilled = Object.values(formData).every((v) => v.trim() !== "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const cleanValue = id === "Phone" ? value.replace(/\D/g, "") : value;
    setFormData((prev) => ({ ...prev, [id]: cleanValue }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isVerified) {
      setStatusMessage("Please complete the CAPTCHA.");
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formsubmit.co/ajax/talent@ayora.agency", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: data,
      });

      const result = await res.json();

      if (result.success === "true") {
        setStatusMessage("✅ Message sent successfully!");
        setFormData({
          "First Name": "",
          "Last Name": "",
          "Email": "",
          "Phone": "",
          "What Can We Help You ?": "",
        });
        // Reset reCAPTCHA
        setIsVerified(false);
        // @ts-ignore
        window.grecaptcha.reset();
      } else {
        setStatusMessage("❌ Failed to send message.");
      }
    } catch (err) {
      setStatusMessage("❌ An error occurred. Please try again.");
    }
  };

  return (
    <section
      id="contact us"
      className="flex sora flex-col items-center justify-center w-full bg-cover bg-center px-3 md:px-14"
    >
      <div className="contactusbgcover w-full flex flex-col items-center py-10 rounded-[35px]">
        <div className="text-center mb-10 max-w-[800px]">
          <p className="inline-block bg-[#6ea4bc] text-white text-[18px] md:text-base px-6 py-2 rounded-full font-normal mb-4">
            Contact Us
          </p>
          <h2 className="text-black text-[24px] sm:text-3xl md:text-4xl font-semibold mb-4">
            Let’s Talk Talent!
          </h2>
          <p className="text-[#333] text-[14px] sm:text-base md:text-lg max-w-[350px] sm:max-w-[730px] mx-auto">
            Have questions or ready to take the next step? Whether you’re
            looking for a job or to start a startup, our team is here to guide
            you every step of the way.
          </p>
        </div>

        <div className="w-full max-w-[720px] bg-white/10 backdrop-blur-[8px] rounded-2xl p-8 md:p-10 flex flex-col items-center">
          <form
            ref={formRef}
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"
            onSubmit={handleSubmit}
          >
            {/* Honeypot & Config */}
            <input type="text" name="_honey" style={{ display: "none" }} />
            <input type="hidden" name="_captcha" value="true" />
            <input type="hidden" name="_template" value="table" />

            {contactData.map((item, index) => (
              <div
                key={item.id}
                className={`flex flex-col w-full ${
                  index === 4 ? "md:col-span-2" : ""
                }`}
              >
                <label
                  htmlFor={item.title}
                  className="text-black text-sm mb-1 capitalize"
                >
                  {item.title}
                </label>
                <input
                  id={item.title}
                  name={item.title}
                  type="text"
                  value={formData[item.title as keyof typeof formData]}
                  onChange={handleChange}
                  className="bg-transparent border-b border-black text-black placeholder-white/70 py-2 px-1 outline-none"
                  required
                />
              </div>
            ))}

            {/* reCAPTCHA */}
            <div className="md:col-span-2">
              <div id="recaptcha-container"></div>
            </div>

            <button
              type="submit"
              disabled={!isVerified || !allFieldsFilled || submitting}
              className={`md:col-span-2 w-full transition-colors duration-300 text-white py-3 rounded-[6px] font-medium text-base border border-white/60 shadow ${(!isVerified || !allFieldsFilled || submitting) ? 'cursor-not-allowed' : ''}`}
              style={{
                background: 'linear-gradient(180deg, rgba(108, 108, 108, 0.15) 0%, rgba(255, 255, 255, 0.00) 100%), #2D586B',
                boxShadow: '0px 1px 2px 0px rgba(45, 88, 107, 0.50), 0px 0px 0px 3px #2D586B',
                border: '1px solid rgba(255, 255, 255, 0.32)',
              }}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                  Submitting...
                </span>
              ) : (
                'Contact me'
              )}
            </button>
          </form>

          {/* Status message */}
          {statusMessage && (
            <p className="mt-4 text-center text-sm text-black font-medium">
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
