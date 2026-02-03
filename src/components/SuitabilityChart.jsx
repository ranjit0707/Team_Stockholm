import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const SuitabilityChart = ({ recommendations }) => {
    const data = {
        labels: recommendations.map(rec => rec.crop),
        datasets: [
            {
                label: 'Suitability Score (%)',
                data: recommendations.map(rec => rec.confidence),
                backgroundColor: 'rgba(16, 185, 129, 0.6)', // Emerald
                borderColor: 'rgba(16, 185, 129, 1)',
                borderWidth: 1,
                borderRadius: 4,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: true,
                text: 'Crop Suitability Comparison',
                color: '#374151',
                font: { size: 16 }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
            },
        },
    };

    return (
        <div className="glass-card fade-in" style={{ padding: '1.5rem', marginTop: '1.5rem', animationDelay: '0.3s' }}>
            <Bar data={data} options={options} />
        </div>
    );
};

export default SuitabilityChart;
