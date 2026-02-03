import React from 'react';
import { Droplets, Beaker, Zap } from 'lucide-react';

const ActionCard = ({ water, fertilizer, isLowCost }) => {
    const itemStyle = { display: 'flex', gap: '1rem', marginBottom: '1rem' };
    const iconBoxStyle = {
        background: '#E0F2FE',
        color: '#0284C7',
        padding: '0.5rem',
        borderRadius: '0.5rem',
        height: 'fit-content'
    };

    return (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', animationDelay: '0.1s', position: 'relative' }}>

            {/* Low Cost Badge */}
            {isLowCost && (
                <div style={{
                    position: 'absolute',
                    top: '-12px',
                    right: '20px',
                    background: '#10B981',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '1rem',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                }}>
                    <Zap size={12} fill="white" /> Low-Cost Friendly
                </div>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
                <div style={itemStyle}>
                    <div style={iconBoxStyle}><Droplets size={24} /></div>
                    <div>
                        <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Irrigation Plan</h4>
                        <p style={{ color: '#4B5563', fontSize: '0.9rem' }}>{water}</p>
                    </div>
                </div>
            </div>

            <div>
                <div style={itemStyle}>
                    <div style={{ ...iconBoxStyle, background: '#FEF3C7', color: '#D97706' }}><Beaker size={24} /></div>
                    <div>
                        <h4 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Fertilizer Schedule {isLowCost ? '(Organic)' : ''}</h4>
                        <p style={{ color: '#4B5563', fontSize: '0.9rem' }}>{fertilizer}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActionCard;
