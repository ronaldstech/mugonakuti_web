import React, { useState, useEffect } from 'react';
import { useNavigate, Route, Routes, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import {
    LayoutDashboard,
    PlusCircle,
    Home,
    Building2,
    GraduationCap,
    Hotel,
    Key,
    DollarSign,
    CheckCircle,
    Users,
    Settings,
    LogOut,
    Menu,
    X
} from 'lucide-react';
import './Dashboard.css';
import UploadProperty from './UploadProperty';
import Spinner from '../../components/ui/Spinner';

// Placeholder components for dashboard sections
const DashboardOverview = () => {
    const { userProfile } = useAuth();
    return (
        <div className="dashboard-overview">
            <h2 className="text-2xl font-bold mb-2">Welcome back, {userProfile?.name?.split(' ')[0] || 'User'}!</h2>
            <p className="text-secondary mb-6">Here's what's happening with your listings today.</p>

            <div className="stats-grid">
                <Card className="stat-card">
                    <div className="stat-icon bg-primary-light">
                        <Home size={28} className="text-primary" />
                    </div>
                    <div>
                        <h3>0</h3>
                        <p>Active Listings</p>
                    </div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-icon bg-success-light">
                        <Users size={28} className="text-success" />
                    </div>
                    <div>
                        <h3>0</h3>
                        <p>Total Views</p>
                    </div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-icon bg-warning-light">
                        <CheckCircle size={28} className="text-warning" />
                    </div>
                    <div>
                        <h3>0</h3>
                        <p>Pending Actions</p>
                    </div>
                </Card>
            </div>

            <div className="recent-activity">
                <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                <Card className="empty-state">
                    <div className="flex flex-col items-center gap-4 py-8">
                        <p className="text-secondary text-lg">No recent activity to show.</p>
                        <Link to="/dashboard/upload">
                            <Button variant="primary" size="md">
                                <PlusCircle className="mr-2" size={18} />
                                Create New Listing
                            </Button>
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const { currentUser, userProfile, logout, loading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Initial state based on window width
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
    const [isSidebarOpen, setIsSidebarOpen] = useState(!isMobile);

    // Redirect if not logged in
    useEffect(() => {
        if (!loading && !currentUser) {
            navigate('/login');
        }
    }, [currentUser, loading, navigate]);

    // Handle responsiveness
    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);

            // Auto close/open logic
            if (!mobile && !isSidebarOpen) {
                setIsSidebarOpen(true);
            } else if (mobile && isSidebarOpen) {
                setIsSidebarOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isSidebarOpen]);

    // Close sidebar on route change for mobile
    useEffect(() => {
        if (isMobile) {
            setIsSidebarOpen(false);
        }
    }, [location.pathname, isMobile]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-primary">
                <Spinner size="lg" color="white" />
            </div>
        );
    }

    if (!currentUser) return null;

    const role = (userProfile?.userType || 'tenant').toLowerCase();

    const getNavItems = () => {
        const items = [
            { path: '/dashboard', label: 'Overview', icon: LayoutDashboard },
        ];

        // Role-based items
        if (['landlord', 'agent', 'hotel_owner'].includes(role)) {
            items.push({ path: '/dashboard/upload', label: 'Upload Property', icon: PlusCircle });
            items.push({ path: '/dashboard/listings', label: 'My Listings', icon: Home });
        }

        if (role === 'admin') {
            items.push({ path: '/dashboard/verification', label: 'Verification', icon: CheckCircle });
            items.push({ path: '/dashboard/users', label: 'User Management', icon: Users });
        }

        items.push({ path: '/profile', label: 'Settings', icon: Settings });

        return items;
    };

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="dashboard-layout">
            {/* Mobile Header */}
            <header className="dashboard-mobile-header">
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
                    >
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                    <span className="logo-text">Mugonakuti</span>
                </div>

                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                        {userProfile?.name?.charAt(0) || currentUser.displayName?.charAt(0) || 'U'}
                    </div>
                </div>
            </header>

            {/* Sidebar Overlay */}
            {isMobile && isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={closeSidebar}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside className={`dashboard-sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h2>Mugonakuti</h2>
                    {isMobile && (
                        <button
                            onClick={closeSidebar}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors md:hidden"
                        >
                            <X size={24} />
                        </button>
                    )}
                </div>

                <div className="user-brief">
                    <div className="avatar-circle">
                        {userProfile?.name?.charAt(0) || currentUser.displayName?.charAt(0) || 'U'}
                    </div>
                    <div className="user-details">
                        <span className="name" title={userProfile?.name || currentUser.displayName}>
                            {userProfile?.name || currentUser.displayName || 'User'}
                        </span>
                        <span className="role-badge">{role}</span>
                    </div>
                </div>

                <nav className="dashboard-nav">
                    {getNavItems().map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                            >
                                <item.icon size={20} className={isActive ? 'text-white' : ''} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}

                    <button onClick={handleLogout} className="nav-item logout-btn">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <Routes>
                    <Route index element={<DashboardOverview />} />
                    <Route path="upload" element={<UploadProperty />} />
                    <Route path="*" element={<DashboardOverview />} />
                </Routes>
            </main>
        </div>
    );
};

export default Dashboard;
