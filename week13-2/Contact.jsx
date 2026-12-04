import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    console.log("Contact form submitted:", form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <section className="page-section contact-section">
      <p className="eyebrow">LET'S CONNECT</p>
      <h1 className="page-title">Get in <span>touch</span></h1>
      <p className="section-intro">Have a question or want to connect? Send me a message using the form below.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
        <label htmlFor="email">Email address</label>
        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="name@example.com" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Write your message..." required />
        <button className="button primary" type="submit">Send message <span>↗</span></button>
        {submitted && <p className="success-message" role="status">Thank you! Your form was submitted. (Check the browser console for the form data.)</p>}
      </form>
    </section>
  );
}
