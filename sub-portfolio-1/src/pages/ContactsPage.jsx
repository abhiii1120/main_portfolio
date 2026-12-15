import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import Navbar from "../components/Navbar";
import SocialIcons from "../components/SocialIcons";
import AnimatedButton from "../components/AnimatedButton";

export default function ContactsPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      designation: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data) => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("Missing EmailJS environment variables");
      alert("Email service is not configured.");
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: data.name,
          to_name: import.meta.env.VITE_EMAILJS_TO_NAME || "abhinay",
          from_email: data.email,
          to_email: import.meta.env.VITE_EMAILJS_TO_EMAIL || "abhinaymhatre1234@gmail.com",
          message: data.designation?.trim()
            ? `Job Title: ${data.designation.trim()}\n\n${data.message}`
            : data.message,
        },
        publicKey,
      );
      alert("Your message has been sent!");
      reset();
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="reach-out">
      <Navbar />
      <div className="main-section">
        <div className="first-container">Reach Out</div>
        <div className="second-container">
          <form className="form-container" onSubmit={handleSubmit(onSubmit)}>
            <div className="header">
              Tell me about your idea. <span>I&apos;ll take it from there.</span>
            </div>
            <div>
              <input
                type="text"
                id="name"
                autoComplete="off"
                placeholder="Your name"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && (
                <p style={{ color: "#f87171", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                  {errors.name.message}
                </p>
              )}
            </div>
            <input
              type="text"
              id="designation"
              autoComplete="off"
              placeholder="Job title"
              {...register("designation")}
            />
            <div>
              <input
                type="email"
                id="email"
                placeholder="Email"
                autoComplete="off"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
              {errors.email && (
                <p style={{ color: "#f87171", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                  {errors.email.message}
                </p>
              )}
            </div>
            <div>
              <textarea
                placeholder="Message"
                autoComplete="off"
                id="message"
                {...register("message", { required: "Message is required" })}
              ></textarea>
              {errors.message && (
                <p style={{ color: "#f87171", fontSize: "0.875rem", marginTop: "0.25rem" }}>
                  {errors.message.message}
                </p>
              )}
            </div>
            <AnimatedButton
              label={isSubmitting ? "Sending..." : "Send Message"}
              onClick={handleSubmit(onSubmit)}
            />
          </form>
          <div className="secondary-content">
            <div className="contacts-container">
              <div className="mail">
                Mail: <span>abhinaymhatre1234@gmail.com</span>
              </div>
              <div className="phone">
                Phone: <span>+91 7738281080</span>
              </div>
            </div>
            <SocialIcons />
          </div>
        </div>
      </div>
    </section>
  );
}
