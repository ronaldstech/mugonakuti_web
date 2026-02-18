import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { GraduationCap, MapPin, Users, DollarSign } from 'lucide-react';
import '../HouseSharing/HouseSharingList.css';

const HostelSearch = () => {
    const hostels = [
        {
            id: 1,
            school: 'University of Malawi',
            distance: '500m',
            village: 'Chirunga',
            capacity: 4,
            occupied: 2,
            rent: 80000,
            images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500']
        },
        {
            id: 2,
            school: 'Polytechnic',
            distance: '1km',
            village: 'Chichiri',
            capacity: 6,
            occupied: 4,
            rent: 70000,
            images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500']
        }
    ];

    return (
        <div className="house-sharing-page">
            <div className="container">
                <div className="page-header">
                    <h1>Student Hostels</h1>
                    <p>Find affordable hostels near your school. First month payment includes 8% platform commission.</p>
                </div>

                <div className="houses-grid">
                    {hostels.map((hostel) => (
                        <Card key={hostel.id} variant="glass" className="house-card">
                            <div className="house-image">
                                <img src={hostel.images[0]} alt="Hostel" />
                            </div>

                            <div className="house-details">
                                <h3>{hostel.school}</h3>
                                <div className="house-info">
                                    <div className="info-item">
                                        <GraduationCap size={18} />
                                        <span>{hostel.distance} from school</span>
                                    </div>
                                    <div className="info-item">
                                        <MapPin size={18} />
                                        <span>{hostel.village}</span>
                                    </div>
                                    <div className="info-item">
                                        <Users size={18} />
                                        <span>{hostel.occupied}/{hostel.capacity} occupied</span>
                                    </div>
                                    <div className="info-item">
                                        <DollarSign size={18} />
                                        <span>MK {hostel.rent.toLocaleString()}/month</span>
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

export default HostelSearch;
