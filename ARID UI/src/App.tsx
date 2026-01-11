import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { ReidentificationTool } from './components/ReidentificationTool';

export default function App() {
  const [showTool, setShowTool] = useState(false);

  if (showTool) {
    return <ReidentificationTool onBack={() => setShowTool(false)} />;
  }

  return <LandingPage onGetStarted={() => setShowTool(true)} />;
}