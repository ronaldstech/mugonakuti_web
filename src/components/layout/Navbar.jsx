import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Home, Building2, GraduationCap, Hotel, Key, DollarSign, Bed, ChevronDown, User, LogOut, LayoutDashboard } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { currentUser, userProfile, logout } = useAuth();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const closeDropdown = () => {
        setIsDropdownOpen(false);
    };

    const toggleProfileDropdown = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    const closeProfileDropdown = () => {
        setIsProfileDropdownOpen(false);
    };

    const handleLogout = async () => {
        await logout();
        navigate('/login');
        closeProfileDropdown();
        closeMenu();
    };

    const primaryLinks = [
        { to: '/', label: 'Home', icon: Home },
        { to: '/house-sharing', label: 'House Sharing', icon: Building2 },
        { to: '/student-hostels', label: 'Student Hostels', icon: GraduationCap },
        { to: '/house-rentals', label: 'House Rentals', icon: Key },
    ];

    const moreLinks = [
        { to: '/hotels-lodges', label: 'Hotels & Lodges', icon: Hotel },
        { to: '/house-sales', label: 'House Sales', icon: DollarSign },
        { to: '/bnb', label: 'BnB', icon: Bed },
    ];

    const allLinks = [...primaryLinks, ...moreLinks];

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    {/* Logo */}
                    <Link to="/" className="navbar-logo" onClick={closeMenu}>
                        <img src="/mugonakuti2.png" alt="Mugonakuti" className="logo-img" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="navbar-links desktop-only">
                        {primaryLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
                            >
                                <link.icon size={18} />
                                <span>{link.label}</span>
                            </Link>
                        ))}

                        {/* More Dropdown */}
                        <div className="nav-dropdown">
                            <button
                                className="nav-link dropdown-trigger"
                                onClick={toggleDropdown}
                                onBlur={() => setTimeout(closeDropdown, 200)}
                            >
                                <span>More</span>
                                <ChevronDown size={16} className={`dropdown-icon ${isDropdownOpen ? 'open' : ''}`} />
                            </button>

                            {isDropdownOpen && (
                                <div className="dropdown-menu">
                                    {moreLinks.map((link) => (
                                        <Link
                                            key={link.to}
                                            to={link.to}
                                            className={`dropdown-item ${location.pathname === link.to ? 'active' : ''}`}
                                            onClick={closeDropdown}
                                        >
                                            <link.icon size={18} />
                                            <span>{link.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Auth Buttons / User Profile */}
                    <div className="navbar-actions desktop-only">
                        <ThemeToggle />

                        {currentUser ? (
                            <div className="nav-dropdown">
                                <button
                                    className="nav-link dropdown-trigger user-profile-trigger"
                                    onClick={toggleProfileDropdown}
                                    onBlur={() => setTimeout(closeProfileDropdown, 200)}
                                >
                                    {currentUser.photoURL ? (
                                        <img src={currentUser.photoURL} alt="Profile" className="nav-avatar" />
                                    ) : (
                                        <div className="nav-avatar-placeholder">
                                            <User size={18} />
                                        </div>
                                    )}
                                    <span className="user-name">{userProfile?.name || currentUser.displayName || 'User'}</span>
                                    <ChevronDown size={16} className={`dropdown-icon ${isProfileDropdownOpen ? 'open' : ''}`} />
                                </button>

                                {isProfileDropdownOpen && (
                                    <div className="dropdown-menu">
                                        <div className="dropdown-item user-info-item">
                                            <span className="text-sm font-medium">{currentUser.email}</span>
                                        </div>
                                        <div className="dropdown-divider"></div>
                                        <Link to="/dashboard" className="dropdown-item" onClick={closeProfileDropdown}>
                                            <LayoutDashboard size={18} />
                                            <span>Dashboard</span>
                                        </Link>
                                        <Link to="/profile" className="dropdown-item" onClick={closeProfileDropdown}>
                                            <User size={18} />
                                            <span>Profile</span>
                                        </Link>
                                        <button className="dropdown-item w-full text-left" onClick={handleLogout}>
                                            <LogOut size={18} />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-ghost btn-sm">
                                    Login
                                </Link>
                                <Link to="/register" className="btn btn-primary btn-sm">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-btn mobile-only"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="mobile-menu">
                        <div className="mobile-menu-links">
                            {allLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className={`mobile-nav-link ${location.pathname === link.to ? 'active' : ''}`}
                                    onClick={closeMenu}
                                >
                                    <link.icon size={20} />
                                    <span>{link.label}</span>
                                </Link>
                            ))}
                        </div>
                        <div className="mobile-menu-actions">
                            <ThemeToggle />
                            {currentUser ? (
                                <>
                                    <div className="mobile-user-info">
                                        <div className="flex items-center gap-2 mb-2">
                                            {currentUser.photoURL ? (
                                                <img src={currentUser.photoURL} alt="Profile" className="nav-avatar" />
                                            ) : (
                                                <div className="nav-avatar-placeholder">
                                                    <User size={18} />
                                                </div>
                                            )}
                                            <div>
                                                <div className="font-medium">{userProfile?.name || currentUser.displayName || 'User'}</div>
                                                <div className="text-xs text-secondary">{currentUser.email}</div>
                                            </div>
                                        </div>
                                        <Link to="/dashboard" className="btn btn-outline w-full mb-2" onClick={closeMenu}>
                                            <LayoutDashboard size={18} />
                                            Dashboard
                                        </Link>
                                        <Link to="/profile" className="btn btn-outline w-full mb-2" onClick={closeMenu}>
                                            <User size={18} />
                                            Profile
                                        </Link>
                                        <button className="btn btn-outline w-full" onClick={handleLogout}>
                                            <LogOut size={18} />
                                            Logout
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="btn btn-ghost" onClick={closeMenu}>
                                        Login
                                    </Link>
                                    <Link to="/register" className="btn btn-primary" onClick={closeMenu}>
                                        Sign Up
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
