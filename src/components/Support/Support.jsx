import React, { useState } from 'react';

const Support = () => {
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');

  const handleSubmitTicket = () => {
    if (ticketSubject && ticketMessage) {
      alert('Support ticket submitted successfully. You will receive a response within 24 hours.');
      setTicketSubject('');
      setTicketMessage('');
    } else {
      alert('Please fill in all fields.');
    }
  };

  const faqs = [
    { question: 'How do I register for Farmer ID?', answer: 'Dial *616# or visit your nearest County agricultural office or KALRO office.' },
    { question: 'How do I update my farm details?', answer: 'Go to My Identity section and click Edit Profile.' },
    { question: 'How do I access credit services?', answer: 'Navigate to the Score Card section to check your eligibility.' }
  ];

  return (
    <div className="support">
      <div className="support-header">
        <h2><i className="fas fa-headset"></i> Farmer Support</h2>
        <p>Get help with your digital farming journey</p>
      </div>

      <div className="support-grid">
        <div className="contact-section">
          <h3>Contact Support</h3>
          <div className="contact-methods">
            <div className="contact-method">
              <i className="fas fa-phone-alt"></i>
              <div>
                <strong>Phone</strong>
                <p>Agro-Advisory Call Center: 0800 721 741 (Toll-Free)</p>
                <p>Ministry Call-Centre: 0800 724 891 (Toll-free)</p>
              </div>
            </div>
            <div className="contact-method">
              <i className="fas fa-envelope"></i>
              <div>
                <strong>MoALD Email</strong>
                <p>info@kilimo.go.ke</p>
              </div>
              <div>
                <strong>KALRO Email</strong>
                <p>info@kalro.org</p>
              </div>
            </div>
            <div className="contact-method">
              <i className="fab fa-whatsapp"></i>
              <div>
                <strong>Websites</strong>
                <p>https://kilimo.go.ke/</p>
                <p>https://kalro.org/</p>
                <p>https://safic.strathmore.edu/</p>
              </div>
            </div>
          </div>
        </div>

        <div className="ticket-section">
          <h3>Submit a Support Ticket</h3>
          <input 
            type="text" 
            placeholder="Subject" 
            value={ticketSubject}
            onChange={(e) => setTicketSubject(e.target.value)}
          />
          <textarea 
            placeholder="Describe your issue..." 
            rows="4"
            value={ticketMessage}
            onChange={(e) => setTicketMessage(e.target.value)}
          ></textarea>
          <button onClick={handleSubmitTicket}>Submit Ticket</button>
        </div>
      </div>

      <div className="faq-section">
        <h3>Frequently Asked Questions</h3>
        {faqs.map((faq, idx) => (
          <details key={idx} className="faq-item">
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>

      <style>{`
        .support {
          padding: 20px 0;
        }

        .support-header {
          margin-bottom: 32px;
        }

        .support-header h2 {
          font-size: 1.8rem;
          font-weight: 800;
          color: #1a2e17;
          margin-bottom: 8px;
        }

        .support-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .contact-section, .ticket-section {
          background: white;
          border-radius: 24px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .contact-section h3, .ticket-section h3 {
          margin-bottom: 20px;
        }

        .contact-methods {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contact-method {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .contact-method i {
          font-size: 1.5rem;
          color: #2b6e3c;
          width: 40px;
        }

        .ticket-section input, .ticket-section textarea {
          width: 100%;
          padding: 12px;
          margin-bottom: 12px;
          border: 1px solid #d4e4ca;
          border-radius: 12px;
          font-family: 'Inter', sans-serif;
        }

        .ticket-section button {
          background: #2b6e3c;
          color: white;
          border: none;
          padding: 10px 24px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
        }

        .faq-section {
          background: white;
          border-radius: 24px;
          padding: 24px;
          border: 1px solid #e2efd8;
        }

        .faq-section h3 {
          margin-bottom: 20px;
        }

        .faq-item {
          margin-bottom: 12px;
          padding: 12px;
          background: #fafef7;
          border-radius: 12px;
        }

        .faq-item summary {
          font-weight: 600;
          cursor: pointer;
          color: #1a2e17;
        }

        .faq-item p {
          margin-top: 12px;
          padding-left: 20px;
          color: #5e7254;
        }
      `}</style>
    </div>
  );
};

export default Support;