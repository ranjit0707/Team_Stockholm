import React from 'react';
import { CheckCircle, CloudRain, Sun, Sprout, MapPin } from 'lucide-react';

const CropCard = ({ crop, confidence, explanation }) => {
    return (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', borderLeft: `6px solid #10B981` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.5rem', color: '#065F46', margin: 0 }}>{crop}</h3>
                <span style={{
                    background: '#D1FAE5',
                    color: '#064E3B',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '1rem',
                    fontSize: '0.85rem',
                    fontWeight: '700'
                }}>
                    {confidence}% Match
                </span>
            </div>

            {/* XAI Section: Why this recommendation? */}
            <div style={{ background: 'rgba(255,255,255,0.6)', borderRadius: '0.75rem', padding: '1rem', marginTop: '1rem' }}>
                <h4 style={{ fontSize: '0.95rem', color: '#059669', marginBottom: '0.75rem', fontWeight: '600' }}>
                    Why this recommendation?
                </h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {explanation && (
                        <>
                            <li style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#374151' }}>
                                <Sprout size={18} color="#D97706" style={{ minWidth: '18px' }} />
                                <span>{explanation.soil}</span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#374151' }}>
                                <Sun size={18} color="#F59E0B" style={{ minWidth: '18px' }} />
                                <span>{explanation.season}</span>
                            </li>
                            <li style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#374151' }}>
                                <CloudRain size={18} color="#3B82F6" style={{ minWidth: '18px' }} />
                                <span>{explanation.rainfall}</span>
                            </li>
                            {explanation.regional && (
                                <li style={{ display: 'flex', gap: '0.75rem', marginBottom: '0', fontSize: '0.9rem', color: '#7C3AED', fontWeight: '500' }}>
                                    <MapPin size={18} color="#8B5CF6" style={{ minWidth: '18px' }} />
                                    <span>{explanation.regional}</span>
                                </li>
                            )}
                        </>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default CropCard;
