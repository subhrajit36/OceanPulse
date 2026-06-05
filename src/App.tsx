import { DashboardProvider } from './context/DashboardContext';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <DashboardProvider>
      <MainLayout>
        <Dashboard />
      </MainLayout>
    </DashboardProvider>
  );
}

export default App;
