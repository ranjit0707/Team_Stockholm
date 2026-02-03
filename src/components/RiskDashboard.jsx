import React from 'react';
import { AlertTriangle, Droplet, TrendingDown, ShieldCheck, AlertOctagon } from 'lucide-react';

const RiskDashboard = ({ risks }) => {
    const getRiskColor = (level) => {
        switch (level) {
            case 'high': return { bg: '#FEE2E2', border: '#EF4444', text: '#991B1B', icon: <AlertOctagon size={24} /> };
            case 'medium': return { bg: '#FEF3C7', border: '#F59E0B', text: '#92400E', icon: <AlertTriangle size={24} /> };
            case 'low': return { bg: '#D1FAE5', border: '#10B981', text: '#065F46', icon: <ShieldCheck size={24} /> };
            default: return { bg: '#F3F4F6', border: '#9CA3AF', text: '#374151', icon: <AlertTriangle size={24} /> };
        }
    };

    const RiskItem = ({ title, level, label }) => {
        const theme = getRiskColor(level);
        return (
            <div style={{
                background: theme.bg,
                border: `1px solid ${theme.border}`,
                borderRadius: '0.75rem',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.5rem',
                flex: 1
            }}>
                <div style={{ color: theme.text }}>{theme.icon}</div>
                <div style={{ fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase', color: theme.text }}>{title}</div>
                <div style={{ fontSize: '1rem', fontWeight: '700', color: theme.text, textTransform: 'capitalize' }}>{level} Risk</div>
            </div>
        );
    };

    return (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#374151', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                🚦 Risk Analysis Dashboard
            </h3>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
                <RiskItem title="Pest Threat" level={risks.pest} />
                <RiskItem title="Water Stress" level={risks.water} />
                <RiskItem title="Crop Failure" level={risks.yield} />
            </div>
        </div>
    );
};

export default RiskDashboard;
