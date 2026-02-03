import React from 'react';

const WhatIfSection = ({ currentRainfall, onToggleRainfall }) => {
    return (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', marginTop: '2rem', animationDelay: '0.4s', borderStyle: 'dashed', borderColor: '#6B7280' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#1F2937' }}>
                🤔 What if Rainfall Changes?
            </h3>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <p style={{ fontSize: '0.9rem', color: '#4B5563', flex: 1 }}>
                    See how recommendations change if rainfall is higher or lower than expected.
                </p>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {['low', 'medium', 'high'].map(level => (
                        <button
                            key={level}
                            onClick={() => onToggleRainfall(level)}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '0.5rem',
                                border: '1px solid #D1D5DB',
                                background: currentRainfall === level ? '#10B981' : 'white',
                                color: currentRainfall === level ? 'white' : '#374151',
                                cursor: 'pointer',
                                fontSize: '0.85rem',
                                textTransform: 'capitalize'
                            }}
                        >
                            {level}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WhatIfSection;
