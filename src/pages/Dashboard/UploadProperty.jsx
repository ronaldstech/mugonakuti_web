import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Home, Building2, GraduationCap, Hotel, DollarSign } from 'lucide-react';

const UploadProperty = () => {
    const { userProfile } = useAuth();
    const role = (userProfile?.userType || 'tenant').toLowerCase();
    const [selectedType, setSelectedType] = useState('rental');

    // Define available upload options based on role
    const getUploadOptions = () => {
        const options = [];

        if (['landlord', 'agent'].includes(role)) {
            options.push({ id: 'rental', label: 'House for Rent', icon: Home });
        }

        if (['agent'].includes(role)) {
            options.push({ id: 'sale', label: 'House for Sale', icon: DollarSign });
        }

        if (['landlord'].includes(role)) {
            options.push({ id: 'hostel', label: 'Student Hostel', icon: GraduationCap });
            options.push({ id: 'sharing', label: 'House Sharing', icon: Building2 });
        }

        if (['hotel_owner'].includes(role)) {
            options.push({ id: 'hotel', label: 'Hotel / Lodge', icon: Hotel });
        }

        return options;
    };

    const options = getUploadOptions();

    // Set default selected type if current selection is invalid for role
    if (!options.find(opt => opt.id === selectedType) && options.length > 0) {
        setSelectedType(options[0].id);
    }

    const renderForm = () => {
        switch (selectedType) {
            case 'rental':
                return <div className="p-4 bg-glass rounded-lg">Rental Form Placeholder</div>;
            case 'sale':
                return <div className="p-4 bg-glass rounded-lg">Sale Form Placeholder</div>;
            case 'hostel':
                return <div className="p-4 bg-glass rounded-lg">Hostel Form Placeholder</div>;
            case 'sharing':
                return <div className="p-4 bg-glass rounded-lg">Sharing Form Placeholder</div>;
            case 'hotel':
                return <div className="p-4 bg-glass rounded-lg">Hotel Form Placeholder</div>;
            default:
                return <div>Select a property type to start uploading.</div>;
        }
    };

    return (
        <div className="upload-property-page">
            <h1 className="text-2xl font-bold mb-6">Upload New Property</h1>

            {options.length === 0 ? (
                <Card className="p-8 text-center">
                    <p className="text-lg text-secondary">
                        Your account type ({role}) does not have permission to upload properties.
                    </p>
                    <div className="mt-4">
                        <Button variant="primary">Upgrade to Landlord or Agent</Button>
                    </div>
                </Card>
            ) : (
                <>
                    <div className="flex gap-4 mb-8 overflow-x-auto py-2">
                        {options.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => setSelectedType(option.id)}
                                className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all border ${selectedType === option.id
                                    ? 'bg-primary text-white border-primary shadow-md'
                                    : 'bg-glass text-secondary border-transparent hover:bg-glass-hover'
                                    }`}
                            >
                                <option.icon size={18} />
                                <span className="whitespace-nowrap font-medium">{option.label}</span>
                            </button>
                        ))}
                    </div>

                    <Card className="p-6">
                        {renderForm()}
                    </Card>
                </>
            )}
        </div>
    );
};

export default UploadProperty;
