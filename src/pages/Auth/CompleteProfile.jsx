import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { UserCircle, Phone, MapPin } from 'lucide-react';
import { auth } from '../../services/firebase.service';
import { updateUserProfile } from '../../services/firebase.service';
import './Auth.css';

const CompleteProfile = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        userType: 'tenant',
        phone: '',
        location: ''
    });
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const currentUser = auth.currentUser;
        if (!currentUser) {
            navigate('/login');
        } else {
            setUser(currentUser);
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (user) {
            await updateUserProfile(user.uid, {
                userType: formData.userType,
                phone: formData.phone,
                location: formData.location,
                profileComplete: true
            });
        }

        navigate('/');
    };

    const handleSkip = () => {
        // User can complete profile later
        navigate('/');
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    if (!user) return null;

    return (
        <div className="auth-page">
            <div className="container">
                <Card variant="glass" className="auth-card">
                    <div className="auth-header">
                        <h2>Complete Your Profile</h2>
                        <p>Help us personalize your experience</p>
                    </div>

                    <div className="profile-info">
                        {user.photoURL && (
                            <img src={user.photoURL} alt={user.displayName} className="profile-avatar" />
                        )}
                        <h3>{user.displayName}</h3>
                        <p className="text-secondary">{user.email}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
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
                                <Phone size={18} />
                                Phone Number (Optional)
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                className="form-input"
                                placeholder="+265 999 123 456"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">
                                <MapPin size={18} />
                                Location (Optional)
                            </label>
                            <input
                                type="text"
                                name="location"
                                className="form-input"
                                placeholder="Blantyre, Malawi"
                                value={formData.location}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="button-group">
                            <Button type="submit" variant="primary" className="flex-1" disabled={loading}>
                                {loading ? 'Saving...' : 'Complete Profile'}
                            </Button>
                            <Button type="button" variant="ghost" onClick={handleSkip}>
                                Skip for now
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
};

export default CompleteProfile;
