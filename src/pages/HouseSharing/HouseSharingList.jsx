import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { MapPin, Users, DollarSign, Home as HomeIcon } from 'lucide-react';
import './HouseSharingList.css';

const HouseSharingList = () => {
    const [showUnlockModal, setShowUnlockModal] = useState(false);
    const [selectedHouses, setSelectedHouses] = useState([]);

    // Mock data
    const houses = [
        {
            id: 1,
            images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500'],
            district: 'Lilongwe',
            village: 'Area 47',
            gender: 'Any',
            contribution: 150000,
            conditions: 'Share utilities, no pets, quiet hours after 10pm',
            contactHidden: true
        },
        {
            id: 2,
            images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500'],
            district: 'Blantyre',
            village: 'Ndirande',
            gender: 'Female Only',
            contribution: 120000,
            conditions: 'Share kitchen, separate bedrooms, WiFi included',
            contactHidden: true
        },
        {
            id: 3,
            images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500'],
            district: 'Mzuzu',
            village: 'Chibavi',
            gender: 'Male Only',
            contribution: 100000,
            conditions: 'Shared living room, own bedroom, parking available',
            contactHidden: true
        }
    ];

    const handleSelectHouse = (houseId) => {
        if (selectedHouses.includes(houseId)) {
            setSelectedHouses(selectedHouses.filter(id => id !== houseId));
        } else if (selectedHouses.length < 3) {
            setSelectedHouses([...selectedHouses, houseId]);
        }
    };

    const handleUnlockContacts = () => {
        setShowUnlockModal(true);
    };

    return (
        <div className="house-sharing-page">
            <div className="container">
                {/* Header */}
                <div className="page-header">
                    <h1>House Sharing</h1>
                    <p>Find roommates and share housing costs. Select up to 3 houses to unlock contacts for MK 3,000.</p>
                </div>

                {/* Unlock Banner */}
                {selectedHouses.length > 0 && (
                    <div className="unlock-banner glass">
                        <div>
                            <strong>{selectedHouses.length} house{selectedHouses.length > 1 ? 's' : ''} selected</strong>
                            <p>You can select up to 3 houses</p>
                        </div>
                        <Button
                            variant="primary"
                            onClick={handleUnlockContacts}
                            disabled={selectedHouses.length === 0}
                        >
                            Unlock Contacts (MK 3,000)
                        </Button>
                    </div>
                )}

                {/* Houses Grid */}
                <div className="houses-grid">
                    {houses.map((house) => (
                        <Card key={house.id} variant="glass" className="house-card">
                            <div className="house-image">
                                <img src={house.images[0]} alt="House" />
                                {selectedHouses.includes(house.id) && (
                                    <div className="selected-badge">Selected</div>
                                )}
                            </div>

                            <div className="house-details">
                                <div className="house-info">
                                    <div className="info-item">
                                        <MapPin size={18} />
                                        <span>{house.district}, {house.village}</span>
                                    </div>
                                    <div className="info-item">
                                        <Users size={18} />
                                        <span>{house.gender}</span>
                                    </div>
                                    <div className="info-item">
                                        <DollarSign size={18} />
                                        <span>MK {house.contribution.toLocaleString()}/month</span>
                                    </div>
                                </div>

                                <div className="house-conditions">
                                    <strong>Conditions:</strong>
                                    <p>{house.conditions}</p>
                                </div>

                                <div className="house-contact">
                                    {house.contactHidden && (
                                        <div className="contact-hidden">
                                            <p>Contact details hidden</p>
                                            <Button
                                                variant={selectedHouses.includes(house.id) ? 'secondary' : 'outline'}
                                                size="sm"
                                                onClick={() => handleSelectHouse(house.id)}
                                                disabled={!selectedHouses.includes(house.id) && selectedHouses.length >= 3}
                                            >
                                                {selectedHouses.includes(house.id) ? 'Selected' : 'Select'}
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Unlock Modal */}
                <Modal
                    isOpen={showUnlockModal}
                    onClose={() => setShowUnlockModal(false)}
                    title="Unlock Contact Details"
                    size="md"
                >
                    <div className="unlock-modal-content">
                        <p>You are about to unlock contact details for {selectedHouses.length} house{selectedHouses.length > 1 ? 's' : ''}.</p>
                        <div className="payment-summary">
                            <div className="summary-row">
                                <span>Houses selected:</span>
                                <strong>{selectedHouses.length}</strong>
                            </div>
                            <div className="summary-row total">
                                <span>Total:</span>
                                <strong>MK 3,000</strong>
                            </div>
                        </div>
                        <p className="payment-note">Payment will be processed via Airtel Money or Mpamba</p>
                        <div className="modal-actions">
                            <Button variant="outline" onClick={() => setShowUnlockModal(false)}>
                                Cancel
                            </Button>
                            <Button variant="primary">
                                Proceed to Payment
                            </Button>
                        </div>
                    </div>
                </Modal>
            </div>
        </div>
    );
};

export default HouseSharingList;
