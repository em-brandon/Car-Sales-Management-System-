import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCars, deleteCar } from '../services/carService';

const CarList = () => {
  const [cars, setCars] = useState([]);

  const fetchCars = async () => {
    const res = await getCars();
    setCars(res.data);
  };

  const handleDelete = async (id) => {
    await deleteCar(id);
    fetchCars();
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <div>
      <Link to="/add">Add New Car</Link>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Make</th><th>Model</th><th>Year</th><th>Price</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map(car => (
            <tr key={car._id}>
              <td>{car.make}</td>
              <td>{car.model}</td>
              <td>{car.year}</td>
              <td>{car.price}</td>
              <td>{car.status}</td>
              <td>
                <Link to={`/edit/${car._id}`}>Edit</Link> | 
                <button onClick={() => handleDelete(car._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default CarList;