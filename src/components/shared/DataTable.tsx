import type { TableColumn } from '../../interfaces/component.interface';

interface DataTableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
}

const DataTable = <T,>({ columns, rows }: DataTableProps<T>): JSX.Element => (
  <div className="overflow-hidden rounded-3xl border border-white/10">
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm text-slate-300">
        <thead className="bg-slate-950/60 text-xs uppercase tracking-[0.2em] text-slate-500">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-4 font-medium">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-white/10">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-4 align-top">
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default DataTable;
