import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppProviders from './providers/AppProviders';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminRoute from './routes/AdminRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Players from './pages/Players';
import PlayerDetails from './pages/PlayerDetails';
import About from './pages/About';
import Register from './pages/Register';

function App() {
  return (
    <AppProviders>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/players" element={<Players />} />
            <Route path="/player/:id" element={<PlayerDetails />} />
            <Route path="/about" element={<About />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/register-opportunity" element={<Register />} />
          </Route>
        </Routes>
      </Router>
    </AppProviders>
  );
}

export default App;
