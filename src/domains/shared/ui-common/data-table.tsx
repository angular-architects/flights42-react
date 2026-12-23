import { type ReactNode, useState } from 'react';

import styles from './data-table.module.css';

export interface Column<T> {
  field: keyof T & string;
  title: string;
  render?: (row: T) => ReactNode;
}

interface SortState<T> {
  field: keyof T;
  direction: 'asc' | 'desc';
}

interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  pageSize?: number;
}

export function DataTable<T extends { id: number }>({
  rows,
  columns,
  pageSize = 2,
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState<T>>({
    field: 'id',
    direction: 'asc',
  });
  const [page, setPage] = useState(0);

  const pageCount = Math.ceil(rows.length / pageSize);
  const start = page * pageSize;
  const visibleRows = sortRows(rows, sort).slice(start, start + pageSize);
  const emptyRowCount = pageSize - visibleRows.length;

  function sortBy(field: keyof T) {
    const isAscending = sort.field === field && sort.direction === 'asc';
    setSort({ field, direction: isAscending ? 'desc' : 'asc' });
    setPage(0);
  }

  return (
    <div className={styles.dataTable}>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.field} onClick={() => sortBy(column.field)}>
                {column.title}
                {sort.field === column.field &&
                  (sort.direction === 'asc' ? ' ↑' : ' ↓')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visibleRows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.field}>
                  {column.render?.(row) ?? String(row[column.field])}
                </td>
              ))}
            </tr>
          ))}
          {Array.from({ length: emptyRowCount }, (_, index) => (
            <tr key={`empty-${index}`} className={styles.emptyRow}>
              <td colSpan={columns.length}>&nbsp;</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.pagination}>
        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}>
          ←
        </button>
        <span className={styles.pageInfo}>
          Page {page + 1} of {pageCount}
        </span>
        <button
          type="button"
          aria-label="Next page"
          disabled={page >= pageCount - 1}
          onClick={() => setPage(page + 1)}>
          →
        </button>
      </div>
    </div>
  );
}

function sortRows<T>(rows: T[], sort: SortState<T>): T[] {
  const factor = sort.direction === 'asc' ? 1 : -1;
  return rows.toSorted((a, b) => {
    if (a[sort.field] === b[sort.field]) {
      return 0;
    }
    return a[sort.field] > b[sort.field] ? factor : -factor;
  });
}
