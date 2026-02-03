import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { getAdvice } from '../logic';
import CropCard from './CropCard';
import ActionCard from './ActionCard';
import RiskDashboard from './RiskDashboard';
import ActionPlanTimeline from './ActionPlanTimeline';
import SuitabilityChart from './SuitabilityChart';
import FarmingSimulator from './FarmingSimulator';

const Dashboard = ({ inputs, onBack }) => {
    // Main advice based on USER inputs
    const recommendations = getAdvice(inputs.soil, inputs.season, inputs.rainfall, inputs.budget, inputs.location);

    // Simulator state
    const [simulatedRainfall, setSimulatedRainfall] = useState(inputs.rainfall);

    return (
        <div className="container" style={{ paddingBottom: '4rem', maxWidth: '1200px' }}>
            <button onClick={onBack} className="btn-primary" style={{ background: 'transparent', color: '#4B5563', padding: '0.5rem 0', boxShadow: 'none' }}>
                <ArrowLeft size={20} /> Back to Search
            </button>

            {/* Header */}
            <h2 style={{ fontSize: '2rem', marginTop: '1rem', marginBottom: '2rem', textAlign: 'center' }}>
                Recommended Strategy
            </h2>

            {/* Main Grid */}
            <div className="grid-responsive" style={{ alignItems: 'start', gap: '2rem' }}>

                {/* Left Column: Core Advice */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {recommendations.map((rec, index) => (
                        <React.Fragment key={index}>
                            <CropCard
                                crop={rec.crop}
                                confidence={rec.confidence}
                                explanation={rec.explanation}
                            />

                            <RiskDashboard risks={rec.risks} />

                            <ActionCard
                                water={rec.water}
                                fertilizer={rec.fertilizer}
                                isLowCost={rec.isLowCost}
                            />

                            <ActionPlanTimeline timeline={rec.timeline} />
                        </React.Fragment>
                    ))}
                </div>

                {/* Right Column: Analysis & Simulator */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {recommendations.length > 0 && (
                        <SuitabilityChart recommendations={recommendations} />
                    )}

                    <FarmingSimulator
                        inputs={inputs}
                        currentRainfall={simulatedRainfall}
                        onToggleRainfall={setSimulatedRainfall}
                    />
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
