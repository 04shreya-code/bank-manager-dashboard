import React from "react";
import "./Tables.css";

const CustomerTable = ({ customers, onDelete }) => {
  if (!customers || customers.length === 0) {
    return (
      <div className="no-data">
        <div className="no-data-icon">👤</div>
        <p>No customers found</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Cust ID</th>
            <th>Customer Name</th>
            <th>Phone Number</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.cust_id}>
              <td className="id-cell">{customer.cust_id}</td>
              <td>{customer.customer_name}</td>
              <td>{customer.phone_number}</td>
              <td>{customer.location}</td>
              <td className="actions-cell">
                <button
                  className="delete-btn"
                  onClick={() =>
                    onDelete(customer.cust_id, customer.customer_name)
                  }
                  title="Delete customer"
                >
                  <span className="delete-btn-icon">🗑️</span>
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

export default CustomerTable;
