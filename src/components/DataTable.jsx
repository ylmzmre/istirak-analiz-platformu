import { useState } from "react";

export default function DataTable({
  columns,
  rows,
  rowKey,
  pageSize: initialPageSize = 10,
}) {
  const [sort, setSort] = useState({ key: null, direction: "ascending" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [tableSearch, setTableSearch] = useState("");

  const filteredRows = rows.filter((row) =>
    columns.some((column) =>
      String(row[column.key] ?? "")
        .toLocaleLowerCase("tr")
        .includes(tableSearch.toLocaleLowerCase("tr")),
    ),
  );

  const sortColumn = columns.find((column) => column.key === sort.key);
  const sortedRows =
    !sortColumn
      ? filteredRows
      : [...filteredRows].sort((left, right) => {
          const leftValue = sortColumn.sortValue
            ? sortColumn.sortValue(left[sort.key], left)
            : left[sort.key];
          const rightValue = sortColumn.sortValue
            ? sortColumn.sortValue(right[sort.key], right)
            : right[sort.key];

          let result;
          const leftMissing = leftValue === null || leftValue === undefined;
          const rightMissing =
            rightValue === null || rightValue === undefined;

          if (leftMissing || rightMissing) {
            result = leftMissing === rightMissing ? 0 : leftMissing ? -1 : 1;
          } else if (
            typeof leftValue === "number" &&
            typeof rightValue === "number"
          ) {
            result = leftValue - rightValue;
          } else {
            result = String(leftValue).localeCompare(String(rightValue), "tr", {
              numeric: true,
              sensitivity: "base",
            });
          }

          return sort.direction === "ascending" ? result : -result;
        });

  const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * pageSize;
  const pageRows = sortedRows.slice(startIndex, startIndex + pageSize);
  const firstRecord = sortedRows.length === 0 ? 0 : startIndex + 1;
  const lastRecord = Math.min(startIndex + pageSize, sortedRows.length);
  const pageStart = Math.max(
    1,
    Math.min(currentPage - 2, pageCount - 4),
  );
  const pageEnd = Math.min(pageCount, pageStart + 4);
  const visiblePages = Array.from(
    { length: pageEnd - pageStart + 1 },
    (_, index) => pageStart + index,
  );

  const handleSort = (key) => {
    setSort((current) => ({
      key,
      direction:
        current.key === key && current.direction === "ascending"
          ? "descending"
          : "ascending",
    }));
    setPage(1);
  };

  return (
    <div className="datatable-wrapper">
      <div className="datatable-top d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
        <label className="d-flex align-items-center gap-2 small">
          Sayfa başına
          <select
            className="form-select form-select-sm w-auto"
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              setPage(1);
            }}
          >
            {[5, 10, 25, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          kayıt
        </label>
        <input
          className="form-control form-control-sm w-auto"
          type="search"
          aria-label="Tabloda ara"
          placeholder="Tabloda ara..."
          value={tableSearch}
          onChange={(event) => {
            setTableSearch(event.target.value);
            setPage(1);
          }}
        />
        <span className="small text-muted">
          {firstRecord}-{lastRecord} / {sortedRows.length} kayıt
        </span>
      </div>

      <div className="table-responsive datatable-container">
        <table className="table table-hover align-middle datatable-table mb-0">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={
                    sort.key === column.key ? sort.direction : "none"
                  }
                >
                  <button
                    className="btn btn-link p-0 text-start text-decoration-none text-dark fw-semibold"
                    type="button"
                    onClick={() => handleSort(column.key)}
                  >
                    {column.label}
                    <span className="ms-1 text-muted" aria-hidden="true">
                      {sort.key === column.key
                        ? sort.direction === "ascending"
                          ? "↑"
                          : "↓"
                        : "↕"}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row, index) => (
              <tr
                key={`${row[rowKey] ?? row.id ?? "row"}-${startIndex + index}`}
              >
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
            {pageRows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center text-muted py-4"
                >
                  Gösterilecek kayıt bulunamadı.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="datatable-bottom d-flex align-items-center justify-content-between mt-3">
        <span className="small text-muted">
          Sayfa {currentPage} / {pageCount}
        </span>
        <nav aria-label="Tablo sayfalama">
          <ul className="pagination pagination-sm mb-0">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                type="button"
                aria-label="Önceki sayfa"
                disabled={currentPage === 1}
                onClick={() => setPage(currentPage - 1)}
              >
                Önceki
              </button>
            </li>
            {pageStart > 1 && (
              <>
                <li className="page-item">
                  <button
                    className="page-link"
                    type="button"
                    onClick={() => setPage(1)}
                  >
                    1
                  </button>
                </li>
                {pageStart > 2 && (
                  <li className="page-item disabled" aria-hidden="true">
                    <span className="page-link">…</span>
                  </li>
                )}
              </>
            )}
            {visiblePages.map((pageNumber) => (
              <li
                className={`page-item ${
                  currentPage === pageNumber ? "active" : ""
                }`}
                key={pageNumber}
              >
                <button
                  className="page-link"
                  type="button"
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  onClick={() => setPage(pageNumber)}
                >
                  {pageNumber}
                </button>
              </li>
            ))}
            {pageEnd < pageCount && (
              <>
                {pageEnd < pageCount - 1 && (
                  <li className="page-item disabled" aria-hidden="true">
                    <span className="page-link">…</span>
                  </li>
                )}
                <li className="page-item">
                  <button
                    className="page-link"
                    type="button"
                    onClick={() => setPage(pageCount)}
                  >
                    {pageCount}
                  </button>
                </li>
              </>
            )}
            <li
              className={`page-item ${
                currentPage === pageCount ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                type="button"
                aria-label="Sonraki sayfa"
                disabled={currentPage === pageCount}
                onClick={() => setPage(currentPage + 1)}
              >
                Sonraki
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
