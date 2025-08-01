import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import CarList from './components/CarList';
import CarForm from './components/CarForm';

function App() {
  return (
    <Router>
      <div className="container">
        <h1>Car Sales Management</h1>
        <Routes>
          <Route path="/" element={<CarList />} />
          <Route path="/add" element={<CarForm />} />
          <Route path="/edit/:id" element={<CarForm />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;