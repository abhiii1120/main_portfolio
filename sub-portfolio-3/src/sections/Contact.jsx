import { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  //service_22jptv8

  const onSubmit = async (data) => {
    console.log(data);

    setLoading(true);
    try {
      await emailjs.send(
        "service_22jptv8",
        "template_7vs2msa",
        {
          from_name: data.name,
          to_name: "abhinay",
          from_email: data.email,
          to_email: "abhinaymhatre1234@gmail.com",
          message: data.message,
        },
        "Qo-a2f0-Pk0vT8qkp",
      );
      alert("Your message has been sent!");
      reset();
    } catch (error) {
      console.error(error);
      alert("something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className="c-space my-20" id="contact">
      <div className="relative flex items-center justify-center flex-col">
        <div className="w-full max-w-2xl rounded-xl border border-black-300 bg-black-200 sm:p-10 p-6 shadow-2xl">
          <h3 className="head-text">Let&apos;s talk</h3>
          <p className="text-lg text-white-600 mt-3">
            Whether you&apos;re looking to build a new website, improve your
            existing platform, or bring a unique project to life, I&apos;m here
            to help.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-10 flex flex-col space-y-7"
          >
            <label className="space-y-3">
              <span className="field-label">Full Name</span>
              <input
                type="text"
                name="name"
                placeholder="ex., John Doe"
                className="field-input"
                {...register("name", {
                  required: "Full Name is required",
                })}
              />
              {errors.name && (
                <p className="text-sm text-red-400">{errors.name.message}</p>
              )}
            </label>
            <label className="space-y-3">
              <span className="field-label">Email address</span>
              <input
                type="email"
                name="email"
                placeholder="ex., JohnDoe@gmail.com"
                className="field-input"
                {...register("email", {
                  required: "Email is required",
                })}
              />
              {errors.email && (
                <p className="text-sm text-red-400">{errors.email.message}</p>
              )}
            </label>
            <label className="space-y-3">
              <span className="field-label">Your message</span>
              <textarea
                name="message"
                placeholder="Share your thoughts or inquiries..."
                className="field-input"
                rows={5}
                {...register("message", {
                  required: "Message is required",
                })}
              />
              {errors.message && (
                <p className="text-sm text-red-400">{errors.message.message}</p>
              )}
            </label>
            <button className="field-btn cursor-pointer disabled:opacity-60" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
              <img
                src="/assets/arrow-up.png"
                alt="arrow-up"
                className="field-btn_arrow"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
