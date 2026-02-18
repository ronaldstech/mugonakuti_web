import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { MapPin, Home as HomeIcon, DollarSign } from 'lucide-react';
import '../HouseSharing/HouseSharingList.css';

const RentalList = () => {
    const rentals = [
        {
            id: 1,
            district: 'Lilongwe',
            village: 'Area 43',
            rent: 500000,
            features: '3 bedrooms, 2 bathrooms, parking',
            postedBy: 'Agent',
            images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500']
        },
        {
            id: 2,
            district: 'Blantyre',
            village: 'Namiwawa',
            rent: 350000,
            features: '2 bedrooms, 1 bathroom, garden',
            postedBy: 'Landlord',
            images: ['https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500']
        }
    ];

    return (
        <div className="house-sharing-page">
            <div className="container">
                <div className="page-header">
                    <h1>House Rentals</h1>
                    <p>Find rental houses with transparent pricing. Payment includes verification option for high-value properties.</p>
                </div>

                <div className="houses-grid">
                    {rentals.map((rental) => (
                        <Card key={rental.id} variant="glass" className="house-card">
                            <div className="house-image">
                                <img src={rental.images[0]} alt="Rental" />
                                <div className="selected-badge">{rental.postedBy}</div>
                            </div>

                            <div className="house-details">
                                <div className="house-info">
                                    <div className="info-item">
                                        <MapPin size={18} />
                                        <span>{rental.district}, {rental.village}</span>
                                    </div>
                                    <div className="info-item">
                                        <HomeIcon size={18} />
                                        <span>{rental.features}</span>
                                    </div>
                                    <div className="info-item">
                                        <DollarSign size={18} />
                                        <span>MK {rental.rent.toLocaleString()}/month</span>
                                    </div>
                                </div>

                                <Button variant="primary" className="w-full" style={{ marginTop: '1rem' }}>
                                    Request Viewing
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RentalList;
