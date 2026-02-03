import React, { useState, useEffect } from 'react';
import { SOIL_TYPES, SEASONS, RAINFALL_LEVELS, BUDGET_OPTIONS, LOCATION_DATA } from '../logic';
import { Shovel, CloudRain, Sun, ArrowRight, Wallet, MapPin, ChevronDown } from 'lucide-react';

const InputForm = ({ onSubmit }) => {
    // Location State
    const [state, setState] = useState('');
    const [district, setDistrict] = useState('');
    const [taluka, setTaluka] = useState('');

    // Farm State
    const [soil, setSoil] = useState(SOIL_TYPES[0].id);
    const [season, setSeason] = useState(SEASONS[0].id);
    const [rainfall, setRainfall] = useState(RAINFALL_LEVELS[0].id);
    const [budget, setBudget] = useState(BUDGET_OPTIONS[0].id);

    // Derived Options with Animation Trigger
    const stateOptions = Object.keys(LOCATION_DATA);
    const districtOptions = state ? Object.keys(LOCATION_DATA[state]) : [];
    const talukaOptions = (state && district) ? LOCATION_DATA[state][district] : [];

    // Handlers
    const handleStateChange = (e) => {
        setState(e.target.value);
        setDistrict('');
        setTaluka('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            location: { state, district, taluka },
            soil,
            season,
            rainfall,
            budget
        });
    };

    const labelStyle = { display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151', fontSize: '0.9rem' };
    const inputGroupStyle = { marginBottom: '1.25rem' };
    const selectStyle = {
        width: '100%',
        padding: '0.75rem',
        borderRadius: '0.5rem',
        border: '1px solid #D1D5DB',
        fontSize: '1rem',
        outline: 'none',
        transition: 'all 0.2s ease-in-out',
        backgroundColor: '#fff',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 1rem center',
        backgroundSize: '1em'
    };

    return (
        <div className="container fade-in" style={{ maxWidth: '700px', paddingTop: '3rem' }}>
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>

                {/* Header */}
                <div style={{ background: '#059669', padding: '1.5rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '1.5rem', color: 'white', margin: 0 }}>🚜 Farming Advisor</h2>
                    <p style={{ color: '#D1FAE5', margin: '0.5rem 0 0', fontSize: '0.9rem' }}>Get personalized crop & fertilizer recommendations</p>
                </div>

                <form onSubmit={handleSubmit} style={{ padding: '2rem' }}>

                    {/* Location Card */}
                    <div className="fade-in" style={{
                        background: '#F0FDFA',
                        border: '1px solid #CCFBF1',
                        borderRadius: '0.75rem',
                        padding: '1.5rem',
                        marginBottom: '2rem'
                    }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0F766E', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={20} /> Farm Location
                        </h3>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                            <div style={inputGroupStyle}>
                                <label style={{ ...labelStyle, fontSize: '0.8rem', color: '#0F766E' }}>State</label>
                                <select style={{ ...selectStyle, borderColor: '#5EEAD4' }} value={state} onChange={handleStateChange} required>
                                    <option value="">Select State</option>
                                    {stateOptions.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>

                            <div style={inputGroupStyle}>
                                <label style={{ ...labelStyle, fontSize: '0.8rem', color: '#0F766E' }}>District</label>
                                <div key={state} className="fade-in"> {/* Re-render animation */}
                                    <select
                                        style={{ ...selectStyle, borderColor: '#5EEAD4', opacity: state ? 1 : 0.6 }}
                                        value={district}
                                        onChange={(e) => setDistrict(e.target.value)}
                                        disabled={!state}
                                        required
                                    >
                                        <option value="">Select District</option>
                                        {districtOptions.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div style={inputGroupStyle}>
                                <label style={{ ...labelStyle, fontSize: '0.8rem', color: '#0F766E' }}>Taluka/Block</label>
                                <div key={district} className="fade-in">
                                    <select
                                        style={{ ...selectStyle, borderColor: '#5EEAD4', opacity: district ? 1 : 0.6 }}
                                        value={taluka}
                                        onChange={(e) => setTaluka(e.target.value)}
                                        disabled={!district}
                                        required
                                    >
                                        <option value="">Select Taluka</option>
                                        {talukaOptions.map(t => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Farm Details Grid */}
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#374151', marginBottom: '1rem', paddingLeft: '0.5rem', borderLeft: '4px solid #D97706' }}>
                        Soil & Climate Details
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div>
                            <label style={labelStyle}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Shovel size={18} color="#D97706" /> Soil Type
                                </span>
                            </label>
                            <select style={selectStyle} value={soil} onChange={(e) => setSoil(e.target.value)}>
                                {SOIL_TYPES.map(type => (
                                    <option key={type.id} value={type.id}>{type.label}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label style={labelStyle}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Sun size={18} color="#F59E0B" /> Season
                                </span>
                            </label>
                            <select style={selectStyle} value={season} onChange={(e) => setSeason(e.target.value)}>
                                {SEASONS.map(type => (
                                    <option key={type.id} value={type.id}>{type.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div>
                            <label style={labelStyle}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <CloudRain size={18} color="#3B82F6" /> Rainfall
                                </span>
                            </label>
                            <select style={selectStyle} value={rainfall} onChange={(e) => setRainfall(e.target.value)}>
                                {RAINFALL_LEVELS.map(type => (
                                    <option key={type.id} value={type.id}>{type.label}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label style={labelStyle}>
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Wallet size={18} color="#10B981" /> Budget
                                </span>
                            </label>
                            <select style={selectStyle} value={budget} onChange={(e) => setBudget(e.target.value)}>
                                {BUDGET_OPTIONS.map(opt => (
                                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.1rem' }}>
                        Get Farming Advice <ArrowRight size={20} />
                    </button>

                </form>
            </div>
        </div>
    );
};

export default InputForm;
