import { useState, useEffect, useRef } from 'react';
import '../css/modal.css';

function Modal({ onClose, onSubmit, userDetails }) {
  const [formData, setFormData] = useState({
    name: userDetails.name || '',
    email: userDetails.email || '',
    preference: 'weekly'
  });
  
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef(null);
  const initialFocusRef = useRef(null);
  
  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
    
    if (initialFocusRef.current) {
      initialFocusRef.current.focus();
    }
    
    return () => {
      if (dialogRef.current) {
        dialogRef.current.close();
      }
    };
  }, []);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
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
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateForm();
    
    if (isValid) {
      onSubmit({
        name: formData.name,
        email: formData.email,
        preference: formData.preference
      });
      setSubmitted(true);
    }
  };
  
  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };
  
  return (
    <dialog
      ref={dialogRef}
      className="modal"
      onClick={handleBackdropClick}
      onClose={onClose} 
    >
      <div className="modal-content">
        <h2>Subscribe to Our Newsletter</h2>
        
        {submitted ? (
          <div className="success-message">
            <p>Thank you for subscribing!</p>
            <p>You will now receive our {formData.preference} updates at {formData.email}.</p>
            <button className="btn" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className={`form-group ${errors.name ? 'error' : ''}`}>
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                ref={initialFocusRef}
                aria-invalid={errors.name ? 'true' : 'false'}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <div className="error-message" id="name-error">{errors.name}</div>
              )}
            </div>
            
            <div className={`form-group ${errors.email ? 'error' : ''}`}>
              <label htmlFor="email">Email Address</label>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <div className="error-message" id="email-error">{errors.email}</div>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="preference">Update Frequency</label>
              <select
                id="preference"
                name="preference"
                value={formData.preference}
                onChange={handleChange}
              >
                <option value="daily">Daily Updates</option>
                <option value="weekly">Weekly Digest</option>
                <option value="monthly">Monthly Newsletter</option>
              </select>
            </div>
            
            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="submit-btn">
                Subscribe
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}

export default Modal;