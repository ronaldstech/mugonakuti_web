import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    {/* About Section */}
                    <div className="footer-section">
                        <h4>Mugonakuti</h4>
                        <p>
                            Malawi's premier platform for finding homes, hostels, hotels, and properties.
                            Connecting tenants, landlords, students, and travelers across the country.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="Facebook">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Twitter">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="social-link" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/house-sharing">House Sharing</Link></li>
                            <li><Link to="/student-hostels">Student Hostels</Link></li>
                            <li><Link to="/hotels-lodges">Hotels & Lodges</Link></li>
                            <li><Link to="/house-rentals">House Rentals</Link></li>
                            <li><Link to="/house-sales">House Sales</Link></li>
                            <li><Link to="/bnb">BnB</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="footer-section">
                        <h4>Support</h4>
                        <ul className="footer-links">
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                            <li><Link to="/terms">Terms & Conditions</Link></li>
                            <li><Link to="/privacy">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-section">
                        <h4>Contact Us</h4>
                        <ul className="footer-contact">
                            <li>
                                <Mail size={18} />
                                <span>info@mugonakuti.com</span>
                            </li>
                            <li>
                                <Phone size={18} />
                                <span>+265 999 123 456</span>
                            </li>
                            <li>
                                <MapPin size={18} />
                                <span>Lilongwe, Malawi</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Mugonakuti. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
