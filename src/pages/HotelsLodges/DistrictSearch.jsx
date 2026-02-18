import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import { MapPin, Star, Wifi, Coffee, Car } from 'lucide-react';
import '../HouseSharing/HouseSharingList.css';

const DistrictSearch = () => {
    const [selectedDistrict, setSelectedDistrict] = useState(null);
    const [showUnlockModal, setShowUnlockModal] = useState(false);

    const districts = [
        { name: 'Lilongwe', count: 45, unlocked: false },
        { name: 'Blantyre', count: 38, unlocked: false },
        { name: 'Mzuzu', count: 22, unlocked: false },
        { name: 'Zomba', count: 18, unlocked: false },
        { name: 'Mangochi', count: 15, unlocked: false },
    ];

    const handleUnlock = (district) => {
        setSelectedDistrict(district);
        setShowUnlockModal(true);
    };

    return (
        <div className="house-sharing-page">
            <div className="container">
                <div className="page-header">
                    <h1>Hotels & Lodges</h1>
                    <p>Discover hotels and lodges across Malawi. Unlock district details for MK 3,000.</p>
                </div>

                <div className="houses-grid">
                    {districts.map((district) => (
                        <Card key={district.name} variant="glass" className="house-card">
                            <div className="house-details">
                                <h3>{district.name}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                                    {district.count} hotels & lodges available
                                </p>
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => handleUnlock(district)}
                                >
                                    Unlock District (MK 3,000)
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>

                <Modal
                    isOpen={showUnlockModal}
                    onClose={() => setShowUnlockModal(false)}
                    title={`Unlock ${selectedDistrict?.name}`}
                    size="md"
                >
                    <div className="unlock-modal-content">
                        <p>Unlock all hotels and lodges in {selectedDistrict?.name} for MK 3,000.</p>
                        <div className="payment-summary">
                            <div className="summary-row total">
                                <span>Total:</span>
                                <strong>MK 3,000</strong>
                            </div>
                        </div>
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

export default DistrictSearch;
