
import './App.css';
import Headers from './common/Header';
import { Outlet } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <Headers></Headers>
      <Outlet> </Outlet>
    </div>
  );
}

export default App;
