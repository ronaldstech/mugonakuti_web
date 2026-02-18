import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Mail, Lock, User, UserCircle } from 'lucide-react';
import { registerWithEmail, signInWithGoogle, createUserProfile } from '../../services/firebase.service';
import './Auth.css';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        userType: 'tenant'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        const { user, error: registerError } = await registerWithEmail(formData.email, formData.password);

        if (registerError) {
            setError(registerError);
            setLoading(false);
        } else {
            // Create user profile in Firestore
            await createUserProfile(user.uid, {
                name: formData.name,
                email: formData.email,
                userType: formData.userType,
                profileComplete: true
            });
            navigate('/');
        }
    };

    const handleGoogleSignUp = async () => {
        setError('');
        setLoading(true);

        const { user, error: googleError } = await signInWithGoogle();

        if (googleError) {
            setError(googleError);
            setLoading(false);
        } else {
            // Create minimal profile for Google users - they can complete it later
            await createUserProfile(user.uid, {
                name: user.displayName || '',
                email: user.email,
                userType: 'tenant', // Default, can be updated later
                profileComplete: false, // Flag to show profile completion prompt
                photoURL: user.photoURL || ''
            });
            // Redirect to profile completion page
            navigate('/complete-profile');
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="auth-page">
            <div className="container">
                <Card variant="glass" className="auth-card">
                    <div className="auth-header">
                        <h2>Create Account</h2>
                        <p>Join Mugonakuti today</p>
                    </div>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    {/* Google Sign Up Button - Prominent */}
                    <Button
                        type="button"
                        variant="outline"
                        className="w-full google-btn"
                        onClick={handleGoogleSignUp}
                        disabled={loading}
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4" />
                            <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853" />
                            <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707 0-.593.102-1.17.282-1.709V4.958H.957C.347 6.173 0 7.548 0 9c0 1.452.348 2.827.957 4.042l3.007-2.335z" fill="#FBBC05" />
                            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </Button>

                    <div className="auth-divider">
                        <span>or sign up with email</span>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label className="form-label">
                                <User size={18} />
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                <Mail size={18} />
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                <UserCircle size={18} />
                                I am a
                            </label>
                            <select
                                name="userType"
                                className="form-select"
                                value={formData.userType}
                                onChange={handleChange}
                            >
                                <option value="tenant">Tenant</option>
                                <option value="landlord">Landlord</option>
                                <option value="agent">Agent</option>
                                <option value="student">Student</option>
                                <option value="hotel_owner">Hotel Owner</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                <Lock size={18} />
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                className="form-input"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                <Lock size={18} />
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                className="form-input"
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>
                    </form>

                    <div className="auth-footer">
                        <p>Already have an account? <Link to="/login">Login</Link></p>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Register;
