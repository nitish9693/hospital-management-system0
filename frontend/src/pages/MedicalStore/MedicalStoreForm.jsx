import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MedicalStoreForm.css';

const MedicalStoreForm = ({ itemToEdit, onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    price: '',
    expiryDate: '',
    manufacturer: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // If editing, preload item data
  useEffect(() => {
    if (itemToEdit) {
      setFormData({
        name: itemToEdit.name || '',
        category: itemToEdit.category || '',
        quantity: itemToEdit.quantity || '',
        price: itemToEdit.price || '',
        expiryDate: itemToEdit.expiryDate?.substring(0, 10) || '',
        manufacturer: itemToEdit.manufacturer || ''
      });
    }
  }, [itemToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    if (!formData.name || !formData.quantity || !formData.price || !formData.expiryDate) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      if (itemToEdit) {
        // PUT for update
        await axios.put(`/api/medical-store/${itemToEdit.id}`, formData);
        setSuccess('Item updated successfully.');
      } else {
        // POST for new item
        await axios.post('/api/medical-store', formData);
        setSuccess('Item added successfully.');
        setFormData({
          name: '',
          category: '',
          quantity: '',
          price: '',
          expiryDate: '',
          manufacturer: ''
        });
      }

      if (onSubmitSuccess) onSubmitSuccess(); // refresh list or close modal
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="medical-store-form">
      <h2>{itemToEdit ? 'Edit Medical Item' : 'Add Medical Item'}</h2>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      <form onSubmit={handleSubmit}>
        <label>Item Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
        />

        <label>Quantity *</label>
        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
        />

        <label>Price (₹) *</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label>Expiry Date *</label>
        <input
          type="date"
          name="expiryDate"
          value={formData.expiryDate}
          onChange={handleChange}
          required
        />

        <label>Manufacturer</label>
        <input
          type="text"
          name="manufacturer"
          value={formData.manufacturer}
          onChange={handleChange}
        />

        <button type="submit">
          {itemToEdit ? 'Update Item' : 'Add Item'}
        </button>
      </form>
    </div>
  );
};

export default MedicalStoreForm;
