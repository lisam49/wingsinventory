import React, { useState } from "react";

const Customers = () => {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Lisebo Mokhutsoane",
      email: "lisebom89@gmail.com",
      phone: "+266 62418934",
      address: "Maseru, Lesotho",
    },
    {
      id: 2,
      name: "Lerato Mohapi",
      email: "lerato@gmail.com",
      phone: "+266 50834567",
      address: "Maputsoe, Lesotho",
    },
  ]);

  // Add new customer (demo)
  const handleAddCustomer = () => {
    const newCustomer = {
      id: Date.now(),
      name: "New Customer",
      email: "new@example.com",
      phone: "+266 50000000",
      address: "New Address",
    };
    setCustomers([...customers, newCustomer]);
  };

  // Delete customer
  const handleDelete = (id) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ marginBottom: "20px", color: "#333" }}>
        Customer Management
      </h1>

      {/* Add customer button */}
      <button
        onClick={handleAddCustomer}
        style={{
          marginBottom: "20px",
          padding: "10px 16px",
          backgroundColor: "#2c4047ff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        + Add New Customer
      </button>

      {/* Table container with card style */}
      <div
        style={{
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f5f5f5" }}>
            <tr>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Address</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer, index) => (
              <tr
                key={customer.id}
                style={{
                  background: index % 2 === 0 ? "#fff" : "#fafafa",
                  transition: "background 0.3s",
                }}
              >
                <td style={tdStyle}>{customer.name}</td>
                <td style={tdStyle}>{customer.email}</td>
                <td style={tdStyle}>{customer.phone}</td>
                <td style={tdStyle}>{customer.address}</td>
                <td style={tdStyle}>
                  <button
                    onClick={() => handleDelete(customer.id)}
                    style={{
                      padding: "6px 12px",
                      background: "#887a79ff",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Reusable styles
const thStyle = {
  padding: "12px",
  textAlign: "left",
  fontWeight: "600",
  fontSize: "14px",
  color: "#333",
  borderBottom: "2px solid #ddd",
};

const tdStyle = {
  padding: "12px",
  fontSize: "14px",
  color: "#555",
  borderBottom: "1px solid #eee",
};

export default Customers;
