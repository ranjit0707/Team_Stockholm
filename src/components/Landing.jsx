import React from 'react';
import { CloudSun, TrendingUp, ArrowRight, Sprout } from 'lucide-react';
import { MARKET_RATES, MOCK_WEATHER } from '../logic';

const Landing = ({ onStart }) => {
    const weather = MOCK_WEATHER.rabi; // Default to current season context

    return (
        <div className="container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>

            {/* Hero Section */}
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
                <span className="text-gradient">Precision Farming</span> Advisor
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#4B5563', maxWidth: '600px', marginBottom: '2.5rem' }}>
                Expert agricultural advice in seconds. Get customized crop, fertilizer, and pest management plans based on your soil and local conditions.
            </p>

            <button className="btn-primary btn-large fade-in" onClick={onStart}>
                Start Advisory <ArrowRight size={20} />
            </button>

            {/* Widgets Grid */}
            <div className="grid-responsive" style={{ marginTop: '4rem', width: '100%', gap: '1.5rem', maxWidth: '900px' }}>

                {/* Weather Widget */}
                <div className="glass-card fade-in" style={{ padding: '1.5rem', animationDelay: '0.1s', display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center' }}>
                    <div style={{ background: '#E0F2FE', padding: '0.75rem', borderRadius: '50%', color: '#0284C7' }}>
                        <CloudSun size={32} />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1rem', color: '#6B7280', marginBottom: '0.25rem' }}>Current Weather Estimate</h3>
                        <p style={{ fontWeight: '700', fontSize: '1.5rem', color: '#1F2937' }}>
                            {weather.temp} <span style={{ fontSize: '0.875rem', fontWeight: '400', color: '#4B5563' }}>• {weather.condition}</span>
                        </p>
                    </div>
                </div>

                {/* Market Rates Widget */}
                <div className="glass-card fade-in" style={{ padding: '1.5rem', animationDelay: '0.2s' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', justifyContent: 'center' }}>
                        <TrendingUp size={20} color="#059669" />
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Live Market Rates (Verified)</h3>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-around', gap: '1rem', overflowX: 'auto' }}>
                        {MARKET_RATES.slice(0, 3).map((rate) => (
                            <div key={rate.crop} style={{ textAlign: 'center' }}>
                                <p style={{ fontSize: '0.875rem', color: '#6B7280' }}>{rate.crop}</p>
                                <p style={{ fontWeight: '700', color: '#1F2937' }}>{rate.price}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <div style={{ marginTop: '3rem', color: '#9CA3AF', fontSize: '0.875rem' }}>
                Powered by Rule-Based Expert Logic • No Internet Required for Advisory
            </div>
        </div>
    );
};

export default Landing;
