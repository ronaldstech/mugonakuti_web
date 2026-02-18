import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { MapPin, DollarSign, Users, Star } from 'lucide-react';
import '../HouseSharing/HouseSharingList.css';

const BnbList = () => {
    const bnbs = [
        {
            id: 1,
            name: 'Lakeside Retreat',
            district: 'Mangochi',
            pricePerNight: 25000,
            rating: 4.8,
            guests: 4,
            images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500']
        },
        {
            id: 2,
            name: 'Mountain View BnB',
            district: 'Mulanje',
            pricePerNight: 18000,
            rating: 4.6,
            guests: 2,
            images: ['https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500']
        }
    ];

    return (
        <div className="house-sharing-page">
            <div className="container">
                <div className="page-header">
                    <h1>Bed & Breakfast</h1>
                    <p>Book comfortable BnB accommodations for short stays across Malawi.</p>
                </div>

                <div className="houses-grid">
                    {bnbs.map((bnb) => (
                        <Card key={bnb.id} variant="glass" className="house-card">
                            <div className="house-image">
                                <img src={bnb.images[0]} alt={bnb.name} />
                            </div>

                            <div className="house-details">
                                <h3>{bnb.name}</h3>
                                <div className="house-info">
                                    <div className="info-item">
                                        <MapPin size={18} />
                                        <span>{bnb.district}</span>
                                    </div>
                                    <div className="info-item">
                                        <Star size={18} />
                                        <span>{bnb.rating} rating</span>
                                    </div>
                                    <div className="info-item">
                                        <Users size={18} />
                                        <span>Up to {bnb.guests} guests</span>
                                    </div>
                                    <div className="info-item">
                                        <DollarSign size={18} />
                                        <span>MK {bnb.pricePerNight.toLocaleString()}/night</span>
                                    </div>
                                </div>

                                <Button variant="primary" className="w-full" style={{ marginTop: '1rem' }}>
                                    Book Now
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BnbList;
