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
    <section className="c-space my-20">
      <div className="relative min-h-screen flex items-center justify-center flex-col">
        <img
          src="/assets/terminal.png"
          alt="terminal background"
          className="absolute inset-0 min-h-screen"
        />
        <div className="contact-container">
          <h3 className="head-text">Let's talk</h3>
          <p className="text-lg text-white-600">
            Whether you're looking to build a new website, improve your existing
            platform, or bring a unique project to life, I'm here to help.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-12 flex flex-col space-y-7"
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
            </label>
            <label className="space-y-3">
              <span className="field-label">Email address</span>
              <input
                type="email"
                name="email"
                placeholder="ex., JohnDoe@gmail.com"
                className="field-input"
                {...register("email", {
                  required: "email is required",
                })}
              />
            </label>
            <label className="space-y-3">
              <span className="field-label">Your message</span>
              <textarea
                name="message"
                placeholder="Share your thoughts or inquiries..."
                className="field-input"
                rows={5}
                {...register("message", {
                  required: "message is required",
                })}
              />
            </label>
            <button className="field-btn" type="submit">
              Send Message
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
