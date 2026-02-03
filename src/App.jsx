import React, { useState } from 'react';
import Landing from './components/Landing';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';
import './index.css';

function App() {
  const [step, setStep] = useState('landing'); // 'landing', 'input', 'dashboard'
  const [inputs, setInputs] = useState(null);

  const handleStart = () => {
    setStep('input');
  };

  const handleFormSubmit = (data) => {
    setInputs(data);
    setStep('dashboard');
  };

  const handleBack = () => {
    setStep('input');
    setInputs(null);
  };

  return (
    <div>
      {step === 'landing' && <Landing onStart={handleStart} />}

      {step === 'input' && <InputForm onSubmit={handleFormSubmit} />}

      {step === 'dashboard' && <Dashboard inputs={inputs} onBack={handleBack} />}
    </div>
  );
}

export default App;
