import React from "react";

function Pagination({ currentPage, totalPages, fetchUsers }) {
  return (
    <div className="pagination">
      <button
        disabled={currentPage === 1}
        onClick={() => fetchUsers(currentPage - 1)}
      >
        Prev
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {currentPage} of {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages}
        onClick={() => fetchUsers(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;