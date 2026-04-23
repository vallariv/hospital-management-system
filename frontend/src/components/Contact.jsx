import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        contact: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('/api/contact.php', formData);
            if (res.data.success) {
                alert(res.data.message);
                setFormData({ name: '', email: '', contact: '', message: '' });
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error(error);
            alert('Error sending message');
        }
    };

    return (
        <div className="container contact-form" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
            <div className="contact-image">
                <img src="https://image.ibb.co/kUagtU/rocket_contact.png" alt="rocket_contact" />
            </div>
            <form onSubmit={handleSubmit}>
                <h3>Drop Us a Message</h3>
                <div className="row">
                    <div className="col-md-6">
                        <div className="form-group">
                            <input type="text" name="name" className="form-control" placeholder="Your Name *" value={formData.name} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <input type="email" name="email" className="form-control" placeholder="Your Email *" value={formData.email} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <input type="tel" name="contact" className="form-control" placeholder="Your Phone Number *" minLength="10" maxLength="10" value={formData.contact} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <input type="submit" name="btnSubmit" className="btnContact" value="Send Message" />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="form-group">
                            <textarea name="message" className="form-control" placeholder="Your Message *" style={{ width: '100%', height: '150px' }} value={formData.message} onChange={handleChange} required></textarea>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Contact;
