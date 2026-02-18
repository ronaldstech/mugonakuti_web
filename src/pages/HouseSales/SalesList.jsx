import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { MapPin, Home as HomeIcon, DollarSign, Bed } from 'lucide-react';
import '../HouseSharing/HouseSharingList.css';

const SalesList = () => {
    const sales = [
        {
            id: 1,
            district: 'Lilongwe',
            village: 'Area 47',
            price: 45000000,
            bedrooms: 4,
            description: 'Modern 4-bedroom house with garden and parking',
            images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=500']
        },
        {
            id: 2,
            district: 'Blantyre',
            village: 'Sunnyside',
            price: 85000000,
            bedrooms: 5,
            description: 'Luxury 5-bedroom mansion with pool',
            images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500']
        }
    ];

    return (
        <div className="house-sharing-page">
            <div className="container">
                <div className="page-header">
                    <h1>House Sales</h1>
                    <p>Buy or sell properties with tiered commission structure (6-12%). All details visible upfront.</p>
                </div>

                <div className="houses-grid">
                    {sales.map((sale) => (
                        <Card key={sale.id} variant="glass" className="house-card">
                            <div className="house-image">
                                <img src={sale.images[0]} alt="House for sale" />
                            </div>

                            <div className="house-details">
                                <h3>MK {sale.price.toLocaleString()}</h3>
                                <div className="house-info">
                                    <div className="info-item">
                                        <MapPin size={18} />
                                        <span>{sale.district}, {sale.village}</span>
                                    </div>
                                    <div className="info-item">
                                        <Bed size={18} />
                                        <span>{sale.bedrooms} bedrooms</span>
                                    </div>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>
                                    {sale.description}
                                </p>

                                <Button variant="primary" className="w-full">
                                    Request Contact
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SalesList;
