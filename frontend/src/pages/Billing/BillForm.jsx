import React, { useState } from 'react';

const servicesList = [
  { id: 1, name: 'Consultation', price: 500 },
  { id: 2, name: 'X-Ray', price: 800 },
  { id: 3, name: 'Blood Test', price: 400 },
  { id: 4, name: 'MRI Scan', price: 5000 },
  { id: 5, name: 'Surgery', price: 20000 },
];

const BillForm = () => {
  const [patientName, setPatientName] = useState('');
  const [patientId, setPatientId] = useState('');
  const [selectedServices, setSelectedServices] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const handleServiceChange = (serviceId) => {
    setSelectedServices((prev) => {
      if (prev.includes(serviceId)) {
        return prev.filter((id) => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
  };

  const calculateTotal = () => {
    return selectedServices.reduce((total, id) => {
      const service = servicesList.find((s) => s.id === id);
      return total + (service?.price || 0);
    }, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const total = calculateTotal();

    const billData = {
      patientName,
      patientId,
      services: selectedServices.map((id) =>
        servicesList.find((s) => s.id === id)
      ),
      total,
    };

    console.log('Billing Info:', billData);
    setSubmitted(true);
  };

  return (
    <div className="bill-form">
      <h2>Hospital Billing Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Patient Name:</label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Patient ID:</label>
          <input
            type="text"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Services:</label>
          {servicesList.map((service) => (
            <div key={service.id}>
              <input
                type="checkbox"
                checked={selectedServices.includes(service.id)}
                onChange={() => handleServiceChange(service.id)}
              />
              {service.name} - ₹{service.price}
            </div>
          ))}
        </div>

        <div>
          <strong>Total: ₹{calculateTotal()}</strong>
        </div>

        <button type="submit">Generate Bill</button>
      </form>

      {submitted && (
        <div className="bill-summary">
          <h3>Bill Generated</h3>
          <p><strong>Patient:</strong> {patientName} (ID: {patientId})</p>
          <p><strong>Services:</strong></p>
          <ul>
            {selectedServices.map((id) => {
              const service = servicesList.find((s) => s.id === id);
              return <li key={id}>{service.name} - ₹{service.price}</li>;
            })}
          </ul>
          <p><strong>Total Amount:</strong> ₹{calculateTotal()}</p>
        </div>
      )}
    </div>
  );
};

export default BillForm;
