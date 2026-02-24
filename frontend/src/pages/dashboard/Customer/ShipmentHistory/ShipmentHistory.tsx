import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, Star, Eye, Package } from 'lucide-react';
import './ShipmentHistory.css';

interface Shipment {
  id: string;
  origin: string;
  destination: string;
  deliveredDate: string;
  rating: number;
}

const ShipmentHistory: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const itemsPerPage = 10;

  // Mock data - 15 shipments for testing pagination
  const mockShipments: Shipment[] = [
    { id: 'SHP-2024-001', origin: 'Los Angeles, CA', destination: 'New York, NY', deliveredDate: '2024-02-20', rating: 5 },
    { id: 'SHP-2024-002', origin: 'Seattle, WA', destination: 'Miami, FL', deliveredDate: '2024-02-18', rating: 4 },
    { id: 'SHP-2024-003', origin: 'Chicago, IL', destination: 'Houston, TX', deliveredDate: '2024-02-15', rating: 5 },
    { id: 'SHP-2024-004', origin: 'Boston, MA', destination: 'San Francisco, CA', deliveredDate: '2024-02-12', rating: 3 },
    { id: 'SHP-2024-005', origin: 'Denver, CO', destination: 'Atlanta, GA', deliveredDate: '2024-02-10', rating: 4 },
    { id: 'SHP-2024-006', origin: 'Phoenix, AZ', destination: 'Philadelphia, PA', deliveredDate: '2024-02-08', rating: 5 },
    { id: 'SHP-2024-007', origin: 'Portland, OR', destination: 'Dallas, TX', deliveredDate: '2024-02-05', rating: 4 },
    { id: 'SHP-2024-008', origin: 'San Diego, CA', destination: 'Detroit, MI', deliveredDate: '2024-02-03', rating: 5 },
    { id: 'SHP-2024-009', origin: 'Austin, TX', destination: 'Minneapolis, MN', deliveredDate: '2024-01-30', rating: 3 },
    { id: 'SHP-2024-010', origin: 'Nashville, TN', destination: 'Las Vegas, NV', deliveredDate: '2024-01-28', rating: 4 },
    { id: 'SHP-2024-011', origin: 'Charlotte, NC', destination: 'Salt Lake City, UT', deliveredDate: '2024-01-25', rating: 5 },
    { id: 'SHP-2024-012', origin: 'Indianapolis, IN', destination: 'Tampa, FL', deliveredDate: '2024-01-22', rating: 4 },
    { id: 'SHP-2024-013', origin: 'Columbus, OH', destination: 'Sacramento, CA', deliveredDate: '2024-01-20', rating: 5 },
    { id: 'SHP-2024-014', origin: 'Jacksonville, FL', destination: 'Kansas City, MO', deliveredDate: '2024-01-18', rating: 3 },
    { id: 'SHP-2024-015', origin: 'San Antonio, TX', destination: 'Cleveland, OH', deliveredDate: '2024-01-15', rating: 4 },
  ];

  // Filter shipments by search query
  const filteredShipments = useMemo(() => {
    return mockShipments.filter(shipment =>
      shipment.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Sort shipments by delivered date
  const sortedShipments = useMemo(() => {
    return [...filteredShipments].sort((a, b) => {
      const dateA = new Date(a.deliveredDate).getTime();
      const dateB = new Date(b.deliveredDate).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });
  }, [filteredShipments, sortOrder]);

  // Paginate shipments
  const totalPages = Math.ceil(sortedShipments.length / itemsPerPage);
  const paginatedShipments = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedShipments.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedShipments, currentPage]);

  const handleSortToggle = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const renderStars = (rating: number) => {
    return (
      <div className="rating-stars">
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            size={14}
            fill={star <= rating ? '#fbbf24' : 'none'}
            stroke={star <= rating ? '#fbbf24' : '#4b5563'}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="shipment-history-page">
      <div className="page-header">
        <div className="header-title">
          <h1>Shipment History</h1>
          <p>View all your past deliveries and completed shipments</p>
        </div>
      </div>

      <div className="history-content">
        <div className="history-controls">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by Shipment ID..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
          <button className="sort-button" onClick={handleSortToggle}>
            Sort by Date: {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
          </button>
        </div>

        {sortedShipments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Package size={48} />
            </div>
            <h3>No Shipment History</h3>
            <p>You don't have any completed shipments yet.</p>
            <p className="empty-subtext">Once you complete your first shipment, it will appear here.</p>
          </div>
        ) : (
          <>
            <div className="history-table-container">
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Shipment ID</th>
                    <th>Origin</th>
                    <th>Destination</th>
                    <th>Delivered Date</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedShipments.map(shipment => (
                    <tr key={shipment.id}>
                      <td className="shipment-id-cell">{shipment.id}</td>
                      <td>{shipment.origin}</td>
                      <td>{shipment.destination}</td>
                      <td>{formatDate(shipment.deliveredDate)}</td>
                      <td>{renderStars(shipment.rating)}</td>
                      <td>
                        <button className="action-btn view-detail-btn">
                          <Eye size={16} />
                          View Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination-controls">
              <div className="pagination-info">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedShipments.length)} of {sortedShipments.length} shipments
              </div>
              <div className="pagination-buttons">
                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>
                <div className="page-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`page-number ${page === currentPage ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ShipmentHistory;
