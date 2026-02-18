import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, GraduationCap, Hotel, Key, DollarSign, Bed, ArrowRight, CheckCircle } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import './Home.css';

const Home = () => {
    const modules = [
        {
            id: 1,
            title: 'House Sharing',
            description: 'Find roommates and share housing costs. Unlock 3 contacts for MK 3,000.',
            icon: Building2,
            link: '/house-sharing',
            gradient: 'gradient-primary',
            features: ['Gender preferences', 'Location filters', 'Secure contact unlock']
        },
        {
            id: 2,
            title: 'Student Hostels',
            description: 'Book hostels near your school. First month includes 8% platform fee.',
            icon: GraduationCap,
            link: '/student-hostels',
            gradient: 'gradient-secondary',
            features: ['School-based search', 'Instant booking', 'Automatic availability']
        },
        {
            id: 3,
            title: 'Hotels & Lodges',
            description: 'Discover hotels and lodges across Malawi. District-based unlock system.',
            icon: Hotel,
            link: '/hotels-lodges',
            gradient: 'gradient-accent',
            features: ['District search', 'Star ratings', 'Subscription plans']
        },
        {
            id: 4,
            title: 'House Rentals',
            description: 'Rent houses with verified listings. Agent and landlord options available.',
            icon: Key,
            link: '/house-rentals',
            gradient: 'gradient-sunset',
            features: ['Verification option', '4-digit code system', 'Transparent pricing']
        },
        {
            id: 5,
            title: 'House Sales',
            description: 'Buy or sell properties. Tiered commission structure (6-12%).',
            icon: DollarSign,
            link: '/house-sales',
            gradient: 'gradient-ocean',
            features: ['Full details visible', 'Buyer tracking', 'Legal protection']
        },
        {
            id: 6,
            title: 'BnB',
            description: 'Book bed & breakfast accommodations. Perfect for short stays.',
            icon: Bed,
            link: '/bnb',
            gradient: 'gradient-forest',
            features: ['Calendar booking', 'Host reviews', 'Instant confirmation']
        }
    ];

    const stats = [
        { value: '10,000+', label: 'Active Listings' },
        { value: '5,000+', label: 'Happy Users' },
        { value: '28', label: 'Districts Covered' },
        { value: '24/7', label: 'Support' }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content animate-fadeIn">
                        <h1 className="hero-title">
                            Find Your Perfect Home in Malawi
                        </h1>
                        <p className="hero-subtitle">
                            The all-in-one platform for house sharing, student hostels, hotels, rentals, sales, and BnB across Malawi.
                            Secure, transparent, and easy to use.
                        </p>
                        <div className="hero-actions">
                            <Link to="/register">
                                <Button variant="primary" size="lg">
                                    Get Started
                                    <ArrowRight size={20} />
                                </Button>
                            </Link>
                            <Link to="/about">
                                <Button variant="outline" size="lg">
                                    Learn More
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div key={index} className="stat-card glass animate-fadeIn" style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Modules Section */}
            <section className="modules-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Explore Our Services</h2>
                        <p>Choose from our comprehensive range of property and accommodation services</p>
                    </div>

                    <div className="modules-grid">
                        {modules.map((module, index) => (
                            <Card
                                key={module.id}
                                variant="glass"
                                hover
                                className="module-card animate-fadeIn"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className={`module-icon ${module.gradient}`}>
                                    <module.icon size={32} />
                                </div>
                                <h3 className="module-title">{module.title}</h3>
                                <p className="module-description">{module.description}</p>

                                <ul className="module-features">
                                    {module.features.map((feature, idx) => (
                                        <li key={idx}>
                                            <CheckCircle size={16} />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link to={module.link} className="module-link">
                                    <Button variant="ghost" className="w-full">
                                        Explore
                                        <ArrowRight size={18} />
                                    </Button>
                                </Link>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="how-it-works">
                <div className="container">
                    <div className="section-header">
                        <h2>How It Works</h2>
                        <p>Get started in three simple steps</p>
                    </div>

                    <div className="steps-grid">
                        <div className="step-card glass animate-slideInLeft">
                            <div className="step-number">1</div>
                            <h3>Browse Listings</h3>
                            <p>Explore thousands of verified properties and accommodations across all 28 districts of Malawi.</p>
                        </div>

                        <div className="step-card glass animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
                            <div className="step-number">2</div>
                            <h3>Make Payment</h3>
                            <p>Secure payment through Airtel Money or Mpamba. Transparent pricing with no hidden fees.</p>
                        </div>

                        <div className="step-card glass animate-slideInLeft" style={{ animationDelay: '0.4s' }}>
                            <div className="step-number">3</div>
                            <h3>Get Connected</h3>
                            <p>Receive contact details or confirmation codes. Connect directly with property owners.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card glass">
                        <h2>Ready to Find Your Perfect Place?</h2>
                        <p>Join thousands of satisfied users across Malawi</p>
                        <Link to="/register">
                            <Button variant="primary" size="lg">
                                Sign Up Now
                                <ArrowRight size={20} />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
