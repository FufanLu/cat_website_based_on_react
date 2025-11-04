import { useState } from 'react';
import '../css/forms.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: '',
    hasAdoption: false
  });
  
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    const inputValue = type === 'checkbox' ? checked : value;
    
    setFormData({
      ...formData,
      [name]: inputValue
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.includes('@')) {
        newErrors.email = 'Please enter a valid email address with @ symbol';
      }
    
    if (formData.phone.trim() && !/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const isValid = validateForm();
    
    if (isValid) {
      // In a real app, you would send this data to a server
      console.log('Form data:', formData);
      
      // Show success message
      setSubmitted(true);
      
      // Reset form fields
      setFormData({
        ...formData,
        message: ''
      });
    }
  };

  return (
    <div className="contact-page container">
      <section className="section">
        <h1>Contact & Adoption</h1>
        <p className="section-description">
          Have questions about cats or interested in adopting? We're here to help!
          Fill out the form below and our team will get back to you as soon as possible.
        </p>
        
        {submitted && (
          <div className="form-submission-confirmation confirmation-spacing">
            <h2>Thank you for your message!</h2>
            <p>
              We've received your inquiry and will respond within 1-2 business days.
              {formData.hasAdoption && ' Our adoption team will provide details about the adoption process.'}
            </p>
            <button 
              className="action-button button-top-spacing"
              onClick={() => setSubmitted(false)}
            >
              Send another message
            </button>
          </div>
        )}
        
        <div className="contact-container">
          <form 
            className={`contact-form ${submitted ? 'hidden' : ''}`}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className={`form-group ${errors.name ? 'error' : ''}`}>
              <label htmlFor="name">Name <span className="required-field">*</span></label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <div className="error-message" id="name-error">{errors.name}</div>
              )}
            </div>
            
            <div className={`form-group ${errors.email ? 'error' : ''}`}>
              <label htmlFor="email">Email <span className="required-field">*</span></label>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <div className="error-message" id="email-error">{errors.email}</div>
              )}
            </div>
            
            <div className={`form-group ${errors.phone ? 'error' : ''}`}>
              <label htmlFor="phone">Phone</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(123) 456-7890"
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
              />
              {errors.phone && (
                <div className="error-message" id="phone-error">{errors.phone}</div>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="general">General Question</option>
                <option value="care">Cat Care</option>
                <option value="health">Cat Health</option>
                <option value="behavior">Cat Behavior</option>
                <option value="adoption">Adoption Inquiry</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div className="form-group checkbox-group">
              <input
                type="checkbox"
                id="hasAdoption"
                name="hasAdoption"
                checked={formData.hasAdoption}
                onChange={handleChange}
              />
              <label htmlFor="hasAdoption" className="checkbox-label">
                I'm interested in adopting a cat
              </label>
            </div>
            
            <div className={`form-group ${errors.message ? 'error' : ''}`}>
              <label htmlFor="message">Message <span className="required-field">*</span></label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                aria-required="true"
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={errors.message ? 'message-error' : undefined}
              ></textarea>
              {errors.message && (
                <div className="error-message" id="message-error">{errors.message}</div>
              )}
            </div>
            
            <div className="form-group form-button-container">
              <button type="submit" className="action-button">
                Send Message
              </button>
            </div>
          </form>
          
          <div className="contact-sidebar">
            <div className="contact-info">
              <h2>Contact Information</h2>
              <p><strong>Email:</strong> info@felinefriends.example</p>
              <p><strong>Phone:</strong> (555) 123-4567</p>
              <p><strong>Hours:</strong> Mon-Fri, 9am-5pm</p>
              
              <h3>Location</h3>
              <p>123 Cat Avenue<br />Seattle, WA 98105</p>
              
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="https://facebook.com" aria-label="Visit our Facebook page">
                  <span className="social-icon" aria-hidden="true">📘</span>
                </a>
                <a href="https://twitter.com" aria-label="Visit our Twitter page">
                  <span className="social-icon" aria-hidden="true">🐦</span>
                </a>
                <a href="https://instagram.com" aria-label="Visit our Instagram page">
                  <span className="social-icon" aria-hidden="true">📷</span>
                </a>
              </div>
            </div>
            
            {formData.hasAdoption && (
              <div className="adoption-info adoption-info-spacing">
                <h2>Adoption Process</h2>
                <ol className="process-steps">
                  <li>Submit your contact information</li>
                  <li>Our team reviews your inquiry</li>
                  <li>Initial phone interview</li>
                  <li>Meet the cat(s) you're interested in</li>
                  <li>Adoption fee payment</li>
                  <li>Take your new friend home!</li>
                </ol>
                <p className="adoption-fee-info">
                  <strong>Adoption Fee:</strong> $50-$150 (varies by cat age and medical needs)
                </p>
                <p>
                  All adopted cats are spayed/neutered, vaccinated, and microchipped
                  before going to their forever homes.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;