import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import { AnalysisProvider } from './context/AnalysisContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Analysis } from './pages/Analysis';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';

function App() {
  return (
    <ThemeProvider>
      <AnalysisProvider>
        <BrowserRouter>
          <div style={{ minHeight: '100vh', background: '#07090f', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/analysis" element={<Analysis />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'rgba(13, 20, 32, 0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                borderRadius: '12px',
                fontSize: '13px',
                color: '#f1f5f9',
                boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              },
              success: {
                iconTheme: { primary: '#10b981', secondary: 'black' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: 'black' },
              },
            }}
          />
        </BrowserRouter>
      </AnalysisProvider>
    </ThemeProvider>
  );
}

export default App;
