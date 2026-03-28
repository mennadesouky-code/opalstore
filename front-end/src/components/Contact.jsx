import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";
import "../styles/style.css"; // استدعاء CSS

export default function Contact() {
  const [showMessage, setShowMessage] = useState(false);

  // حالات الفورم لكل حقل
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا ممكن تبعتي البيانات ل API
    setShowMessage(true);

    // امسحي البيانات بعد الإرسال
    setName("");
    setEmail("");
    setMessage("");

    // اخفاء الرسالة بعد 3 ثواني
    setTimeout(() => setShowMessage(false), 2000);
  };

  return (
    <div className="container my-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-light">Contact Us</h2>
        <p className="text-light">
          We’d love to hear from you. Send us a message!
        </p>
      </div>

      {/* رسالة النجاح */}
      {showMessage && (
        <div className="alert alert-success text-center">
          Your message has been sent successfully!
        </div>
      )}

      <div className="row g-4">
        {/* Contact Info */}
        <div className="col-md-5">
          <div className="card shadow-sm p-4 h-100">
            <h5 className="fw-bold mb-4">Get in Touch</h5>

            <p>
              <FaMapMarkerAlt className="me-2 text-primary" />
              Cairo, Egypt
            </p>

            <p>
              <FaPhone className="me-2 text-primary" />
              +20 100 123 4567
            </p>

            <p>
              <FaEnvelope className="me-2 text-primary" />
              support@OpalStore.com
            </p>

            <p className="text-light mt-4">
              Our support team is available 24/7 to answer your questions.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-md-7">
          <div className="card shadow-sm p-4">
            <h5 className="fw-bold mb-4">Send Message</h5>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>

             <button type="submit" className="contact-btn px-4">
  Send Message
</button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
