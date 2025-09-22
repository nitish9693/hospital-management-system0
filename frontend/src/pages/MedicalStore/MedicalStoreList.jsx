import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MedicalStoreList.css';
import { Link } from 'react-router-dom';

const MedicalStoreList = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchMedicalItems();
  }, []);

  const fetchMedicalItems = async () => {
    try {
      const res = await axios.get('/api/medical-store');
      setItems(res.data);
    } catch (err) {
      setError('Failed to fetch medical items.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      await axios.delete(`/api/medical-store/${id}`);
      setSuccess('Item deleted successfully.');
      fetchMedicalItems(); // refresh list
    } catch (err) {
      setError('Failed to delete the item.');
    }
  };

  if (loading) return <p>Loading medical store items...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="medical-store-list">
      <h2>Medical Store Inventory</h2>

      {success && <p className="success">{success}</p>}

      <div className="add-link">
        <Link to="/medical-store/add">+ Add New Item</Link>
      </div>

      <table>
        <thead>
          <tr>
            <th>Item Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price (₹)</th>
            <th>Expiry Date</th>
            <th>Manufacturer</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan="7">No items found.</td>
            </tr>
          )}
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.quantity}</td>
              <td>{item.price}</td>
              <td>{new Date(item.expiryDate).toLocaleDateString()}</td>
              <td>{item.manufacturer}</td>
              <td>
                <Link to={`/medical-store/edit/${item.id}`} className="action edit">Edit</Link>
                <button onClick={() => handleDelete(item.id)} className="action delete">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MedicalStoreList;
