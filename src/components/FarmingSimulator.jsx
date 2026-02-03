import React from 'react';
import { ArrowRight, ArrowDown, ArrowUp } from 'lucide-react';
import { getAdvice } from '../logic';

const FarmingSimulator = ({ inputs, currentRainfall, onToggleRainfall }) => {
    const currentAdvice = getAdvice(inputs.soil, inputs.season, currentRainfall)[0]; // Top pick match

    // Scenarios to compare
    const scenarios = ['low', 'medium', 'high'];

    return (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', marginTop: '2rem', border: '2px dashed #93C5FD', background: '#EFF6FF' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#1E40AF', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🚜 Farming Simulator: What if?
            </h3>

            <p style={{ marginBottom: '1.5rem', color: '#3B82F6' }}>
                Simulate different rainfall conditions to see how your strategy should change.
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', justifyContent: 'center' }}>
                {scenarios.map(level => (
                    <button
                        key={level}
                        onClick={() => onToggleRainfall(level)}
                        style={{
                            padding: '0.5rem 1.5rem',
                            borderRadius: '2rem',
                            border: currentRainfall === level ? '2px solid #2563EB' : '1px solid #BFDBFE',
                            background: currentRainfall === level ? '#3B82F6' : 'white',
                            color: currentRainfall === level ? 'white' : '#1E40AF',
                            cursor: 'pointer',
                            fontWeight: '600',
                            textTransform: 'capitalize',
                            boxShadow: currentRainfall === level ? '0 4px 6px -1px rgba(59, 130, 246, 0.5)' : 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        {level} Rainfall
                    </button>
                ))}
            </div>

            {/* Comparison View */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '1rem', alignItems: 'center' }}>

                {/* Original Inputs (User's Baseline) */}
                <div style={{ padding: '1rem', background: 'white', borderRadius: '0.75rem', opacity: 0.7, border: '1px solid #E5E7EB' }}>
                    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#6B7280', marginBottom: '0.5rem' }}>Original Plan</h4>
                    <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{inputs.rainfall} Rain</div>
                </div>

                <ArrowRight color="#9CA3AF" />

                {/* Simulated Output */}
                <div style={{ padding: '1rem', background: 'white', borderRadius: '0.75rem', border: '2px solid #3B82F6', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.2)' }}>
                    <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#3B82F6', marginBottom: '0.5rem' }}>
                        Simulated Outcome
                    </h4>
                    {currentAdvice ? (
                        <div>
                            <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#111827', marginBottom: '0.25rem' }}>
                                {currentAdvice.crop}
                            </div>
                            <div style={{ fontSize: '0.9rem', color: '#059669', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <ArrowUp size={16} /> {currentAdvice.confidence}% Confidence
                            </div>
                            <div style={{ fontSize: '0.85rem', color: '#6B7280', marginTop: '0.5rem', fontStyle: 'italic' }}>
                                "{currentAdvice.explanation.rainfall}"
                            </div>
                        </div>
                    ) : (
                        <div style={{ color: '#EF4444' }}>No suitable crop found for this scenario.</div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default FarmingSimulator;
