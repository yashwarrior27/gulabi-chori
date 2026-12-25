import React from 'react';

export default function OrderHistory() {
  const orders = Array.from({ length: 15 }, (_, i) => ({
    sno: String(i + 1).padStart(2, '0'),
    date: '12 July 2026',
    productId: `GC${235478 + i}`,
    message: 'Message content goes here regarding order query.',
  }));

  return (
    <div className="order-history-page">
      <div className="main-category main-category-inner order-history py-5">
        <div className="container">
          <div className="section-heading text-center mb-4" data-aos="fade-up" data-aos-duration="1500">
            <h1>Order History</h1>
          </div>
          <div className="history-table table-responsive shadow-sm rounded" data-aos="fade-right" data-aos-duration="1500">
            <table className="table table-hover w-100 mb-0">
              <thead className="table-dark">
                <tr>
                  <th>S.No.</th>
                  <th>Date</th>
                  <th>Product ID</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((ord) => (
                  <tr key={ord.sno}>
                    <td>{ord.sno}</td>
                    <td>{ord.date}</td>
                    <td><b>{ord.productId}</b></td>
                    <td>{ord.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
