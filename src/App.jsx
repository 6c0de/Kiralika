import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Search from './pages/Search';
import OnboardingRent from './components/OnboardingRent';
import OnboardingEarnIncome from './components/OnboardingEarnIncome';
import OnboardingWelcome from './components/OnboardingWelcome';

function App() {
  return (
    <div>
      <nav style={{ padding: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <Link to="/">Home</Link>
        <Link to="/search">Search</Link>
        <Link to="/onboarding">Onboarding</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/onboarding" element={<OnboardingFlow />} />
      </Routes>
    </div>
  );
}

function OnboardingFlow() {
  // This is a placeholder for the full onboarding flow
  return <OnboardingWelcome />;
}

export default App;
