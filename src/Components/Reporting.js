import { Link } from "react-router-dom";
import React from "react";

export default function Reporting() {
  return (
    <div className="reporting-container">
      <h3 className="reporting-title">Reporting<br></br>  Generate insights from your POS data. These reports help monitor stock
        levels, track sales performance, and understand business trends for
        better decision-making.</h3>
       
      
       

      <ul className="reporting-list">
        <li>
          <Link to="/buy" className="reporting-link">
            <strong>Sales Transactions</strong>
          </Link>{" "}
          – view a detailed list of customer purchases, payment methods, and
          dates for auditing and tracking.
        </li>
        <li>
          <Link to="/dashboard" className="reporting-link">
            <strong>Inventory Summary</strong>
          </Link>{" "}
          – provides an overview of all products, categories, quantities, and
          total stock value.
        </li>
        <li>
          <Link to="/customers" className="reporting-link">
            <strong>Customer Activity</strong>
          </Link>{" "}
          – shows top customers, frequent buyers, and customer purchase
          patterns.
        </li>
      </ul>

      <p className="reporting-footer">
        Use these reports to forecast demand, prevent stockouts, and maximize
        sales opportunities.
      </p>
    </div>
  );
}
