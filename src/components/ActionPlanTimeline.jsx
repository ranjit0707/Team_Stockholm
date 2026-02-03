import React from 'react';
import { Shovel, Sprout, CloudRain, Shield } from 'lucide-react';

const ActionPlanTimeline = ({ timeline }) => {
    const getIcon = (index) => {
        switch (index) {
            case 0: return <Shovel size={20} color="#D97706" />;
            case 1: return <Sprout size={20} color="#10B981" />;
            case 2: return <CloudRain size={20} color="#3B82F6" />;
            case 3: return <Shield size={20} color="#EF4444" />;
            default: return <Sprout size={20} />;
        }
    };

    return (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', marginTop: '1.5rem', borderLeft: 'none' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: '#374151' }}>
                📅 4-Week Action Plan
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {timeline.map((step, index) => (
                    <div key={index} style={{ display: 'flex', gap: '1rem', position: 'relative' }}>
                        {/* Connector Line */}
                        {index < timeline.length - 1 && (
                            <div style={{
                                position: 'absolute',
                                left: '20px',
                                top: '40px',
                                bottom: '-24px',
                                width: '2px',
                                background: '#E5E7EB'
                            }}></div>
                        )}

                        {/* Icon Bubble */}
                        <div style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '50%',
                            background: '#F3F4F6',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            zIndex: 1,
                            border: '2px solid white',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            {getIcon(index)}
                        </div>

                        {/* Content */}
                        <div style={{ paddingTop: '0.25rem' }}>
                            <div style={{ fontSize: '0.85rem', color: '#6B7280', fontWeight: '600', textTransform: 'uppercase' }}>
                                Week {step.week} • {step.title}
                            </div>
                            <div style={{ fontSize: '1rem', color: '#1F2937', marginTop: '0.25rem' }}>
                                {step.task}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActionPlanTimeline;
