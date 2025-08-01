import React, { useEffect, useState } from 'react';
  import { useNavigate, useParams } from 'react-router-dom';
    import { addCar, getCar, updateCar } from '../services/carService';

const CarForm = () => {
  const [car, setCar] = useState({ make: '', model: '', year: '', price: '', status: 'available' });
  const { id } = useParams();
  const navigate = useNavigate();


  useEffect(() => {
    if (id) {
      getCar(id).then(res => setCar(res.data));
    }
  }, [id]);


  const handleChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await updateCar(id, car);
    } else {
      await addCar(car);
    }
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="make" value={car.make} onChange={handleChange} placeholder="Make" required /><br />

      <input name="model" value={car.model} onChange={handleChange} placeholder="Model" required /><br />

      <input name="year" type="number" value={car.year} onChange={handleChange} placeholder="Year" required /><br />
      
      <input name="price" type="number" value={car.price} onChange={handleChange} placeholder="Price" required /><br />
      
      <select name="status" value={car.status} onChange={handleChange}>
        <option value="available">Available</option>
        <option value="sold">Sold</option>
      </select><br />
      <button type="submit">Submit</button>
    </form>
  );
};
export default CarForm;