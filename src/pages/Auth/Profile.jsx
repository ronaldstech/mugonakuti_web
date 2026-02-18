import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { User, Mail, Phone, MapPin, Lock, Camera, Shield, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { updateUserProfile, updateUserPassword, updateUserEmail } from '../../services/firebase.service';
import './Auth.css';

const Profile = () => {
    const navigate = useNavigate();
    const { currentUser, userProfile, refreshProfile } = useAuth();

    const [activeTab, setActiveTab] = useState('personal');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    // Form states
    const [personalForm, setPersonalForm] = useState({
        name: '',
        phone: '',
        location: '',
        photoURL: ''
    });

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const [userType, setUserType] = useState('tenant');

    // Load user data when available
    useEffect(() => {
        if (!currentUser) {
            navigate('/login');
            return;
        }

        if (userProfile) {
            setPersonalForm({
                name: userProfile.name || currentUser.displayName || '',
                phone: userProfile.phone || '',
                location: userProfile.location || '',
                photoURL: userProfile.photoURL || currentUser.photoURL || ''
            });
            setUserType(userProfile.userType || 'tenant');
        }
    }, [currentUser, userProfile, navigate]);

    const handlePersonalSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            // Update Firestore Profile
            const updateData = {
                name: personalForm.name,
                phone: personalForm.phone,
                location: personalForm.location,
                photoURL: personalForm.photoURL
            };

            const { error } = await updateUserProfile(currentUser.uid, updateData);

            if (error) throw new Error(error);

            // Refetch profile to update context
            await refreshProfile();

            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setMessage({ type: 'error', text: 'New passwords do not match' });
            setLoading(false);
            return;
        }

        try {
            const { error } = await updateUserPassword(passwordForm.newPassword);
            if (error) throw new Error(error);

            setMessage({ type: 'success', text: 'Password updated successfully!' });
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update password. You may need to re-login properly.' });
        } finally {
            setLoading(false);
        }
    };

    const handleUserTypeUpdate = async () => {
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const { error } = await updateUserProfile(currentUser.uid, { userType });
            if (error) throw new Error(error);

            await refreshProfile();
            setMessage({ type: 'success', text: `Account type updated to ${userType}` });
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setLoading(false);
        }
    };

    if (!currentUser) return null;

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-header">
                    <div className="profile-cover"></div>
                    <div className="profile-avatar-container">
                        <img
                            src={personalForm.photoURL || 'https://via.placeholder.com/150'}
                            alt="Profile"
                            className="profile-avatar-lg"
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/150' }}
                        />
                        {/* In a real app, this would trigger file upload */}
                        <div className="avatar-edit-badge">
                            <Camera size={18} />
                        </div>
                    </div>
                    <h1 className="profile-name">{userProfile?.name || currentUser.displayName || 'User'}</h1>
                    <p className="profile-email">{currentUser.email}</p>
                    <div className="profile-badges">
                        <span className="badge badge-primary">{userType.charAt(0).toUpperCase() + userType.slice(1)}</span>
                        {userProfile?.profileComplete && <span className="badge badge-success">Verified</span>}
                    </div>
                </div>

                <div className="profile-content">
                    {/* Sidebar Tabs */}
                    <div className="profile-sidebar">
                        <Card className="sidebar-card">
                            <button
                                className={`sidebar-link ${activeTab === 'personal' ? 'active' : ''}`}
                                onClick={() => setActiveTab('personal')}
                            >
                                <User size={20} />
                                <span>Personal Info</span>
                            </button>
                            <button
                                className={`sidebar-link ${activeTab === 'security' ? 'active' : ''}`}
                                onClick={() => setActiveTab('security')}
                            >
                                <Shield size={20} />
                                <span>Security</span>
                            </button>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="profile-main">
                        {message.text && (
                            <div className={`alert alert-${message.type} mb-4`}>
                                {message.text}
                            </div>
                        )}

                        {activeTab === 'personal' && (
                            <Card className="profile-card">
                                <div className="card-header">
                                    <h3>Personal Information</h3>
                                    <p>Update your personal details and public profile</p>
                                </div>
                                <form onSubmit={handlePersonalSubmit} className="profile-form">
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Full Name</label>
                                            <div className="input-icon-wrapper">
                                                <User size={18} />
                                                <input
                                                    type="text"
                                                    value={personalForm.name}
                                                    onChange={(e) => setPersonalForm({ ...personalForm, name: e.target.value })}
                                                    className="form-input"
                                                    placeholder="John Doe"
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label>Phone Number</label>
                                            <div className="input-icon-wrapper">
                                                <Phone size={18} />
                                                <input
                                                    type="tel"
                                                    value={personalForm.phone}
                                                    onChange={(e) => setPersonalForm({ ...personalForm, phone: e.target.value })}
                                                    className="form-input"
                                                    placeholder="+265 999 123 456"
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label>Location</label>
                                            <div className="input-icon-wrapper">
                                                <MapPin size={18} />
                                                <input
                                                    type="text"
                                                    value={personalForm.location}
                                                    onChange={(e) => setPersonalForm({ ...personalForm, location: e.target.value })}
                                                    className="form-input"
                                                    placeholder="Blantyre, Malawi"
                                                />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label>Profile Picture URL</label>
                                            <div className="input-icon-wrapper">
                                                <Camera size={18} />
                                                <input
                                                    type="text"
                                                    value={personalForm.photoURL}
                                                    onChange={(e) => setPersonalForm({ ...personalForm, photoURL: e.target.value })}
                                                    className="form-input"
                                                    placeholder="https://example.com/photo.jpg"
                                                />
                                            </div>
                                            <small className="text-secondary">Paste a direct link to an image (e.g. from Google Photos or Imgur)</small>
                                        </div>
                                    </div>

                                    <div className="divider"></div>

                                    <div className="card-header">
                                        <h3>Account Type</h3>
                                        <p>Manage your user role on the platform</p>
                                    </div>
                                    <div className="form-group">
                                        <label>I am a:</label>
                                        <div className="flex gap-2">
                                            <select
                                                value={userType}
                                                onChange={(e) => setUserType(e.target.value)}
                                                className="form-select flex-1"
                                            >
                                                <option value="tenant">Tenant</option>
                                                <option value="landlord">Landlord</option>
                                                <option value="agent">Agent</option>
                                                <option value="student">Student</option>
                                                <option value="hotel_owner">Hotel Owner</option>
                                            </select>
                                            <Button type="button" onClick={handleUserTypeUpdate} variant="outline" size="sm" disabled={loading}>
                                                Update Role
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="form-actions">
                                        <Button type="submit" variant="primary" disabled={loading}>
                                            {loading ? 'Saving...' : 'Save Changes'}
                                            <Save size={18} className="ml-2" />
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        )}

                        {activeTab === 'security' && (
                            <Card className="profile-card">
                                <div className="card-header">
                                    <h3>Security Settings</h3>
                                    <p>Manage your password and account security</p>
                                </div>
                                <form onSubmit={handlePasswordSubmit} className="profile-form">
                                    <div className="form-group">
                                        <label>New Password</label>
                                        <div className="input-icon-wrapper">
                                            <Lock size={18} />
                                            <input
                                                type="password"
                                                value={passwordForm.newPassword}
                                                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                                className="form-input"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Confirm New Password</label>
                                        <div className="input-icon-wrapper">
                                            <Lock size={18} />
                                            <input
                                                type="password"
                                                value={passwordForm.confirmPassword}
                                                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                                className="form-input"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                    </div>

                                    <div className="alert alert-warning">
                                        <p>Note: If you signed in with Google, you don't need to update your password here. This is only for email/password accounts.</p>
                                    </div>

                                    <div className="form-actions">
                                        <Button type="submit" variant="primary" disabled={loading || !passwordForm.newPassword}>
                                            {loading ? 'Updating...' : 'Update Password'}
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
