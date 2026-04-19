import { AppProvider } from './context/AppContext';
import { Sidebar } from './components/Sidebar/Sidebar';
import { CeilingCanvas } from './components/Canvas/CeilingCanvas';
import './App.css';

function App() {
  return (
    <AppProvider>
      <div className="app-layout">
        <Sidebar />
        <main className="canvas-container">
          <CeilingCanvas />
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
