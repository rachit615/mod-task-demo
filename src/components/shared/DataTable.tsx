export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  widthClass?: string;
  headerClassName?: string;
  cellClassName?: string;
  render: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  headerVariant?: "navy" | "muted";
  caption?: string;
  footer?: React.ReactNode;
  emptyMessage?: string;
}

const alignClass = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

export default function DataTable<T>({
  columns,
  data,
  rowKey,
  headerVariant = "muted",
  caption,
  footer,
  emptyMessage = "No records found.",
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-sm border border-slate-100 bg-white shadow-sm">
      {caption && (
        <p className="sr-only" id={`${caption}-caption`}>
          {caption}
        </p>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr
              className={
                headerVariant === "navy"
                  ? "bg-navy-800 text-white"
                  : "border-b border-slate-100 bg-slate-050 text-slate-600"
              }
            >
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`px-6 py-4 text-xs font-bold uppercase tracking-wider ${
                    alignClass[col.align ?? "left"]
                  } ${col.widthClass ?? ""} ${col.headerClassName ?? ""}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-10 text-center text-sm text-slate-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="group transition-colors hover:bg-slate-050"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-6 py-5 align-top text-sm text-slate-700 ${
                        alignClass[col.align ?? "left"]
                      } ${col.cellClassName ?? ""}`}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {footer && (
        <div className="border-t border-slate-100 bg-slate-050 px-6 py-4">
          {footer}
        </div>
      )}
    </div>
  );
}
