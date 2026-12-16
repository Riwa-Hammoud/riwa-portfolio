import type { DataTableProps } from "@/types";
import { Card } from "./Card";

/** A real table from md up. On a phone every row becomes a small card, so nothing scrolls sideways. */
export function DataTable({ caption, columns, rows }: DataTableProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="hidden overflow-hidden rounded-card border border-border md:block">
        <table className="w-full border-collapse text-left text-sm leading-6">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead className="bg-white/4 text-foreground">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-4 py-3 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-t border-border align-top">
                {row.map((cell, index) => (
                  <td
                    key={columns[index]}
                    className={index === 0 ? "px-4 py-3 font-medium text-foreground" : "px-4 py-3 text-muted"}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="flex flex-col gap-3 md:hidden">
        {rows.map((row) => (
          <Card key={row[0]} as="li" className="flex flex-col gap-2 p-4">
            <p className="font-medium text-foreground">{row[0]}</p>
            {row.slice(1).map((cell, index) => (
              <p key={columns[index + 1]} className="text-sm leading-6 text-muted">
                {columns.length > 2 ? (
                  <span className="font-medium text-foreground/80">{columns[index + 1]}: </span>
                ) : null}
                {cell}
              </p>
            ))}
          </Card>
        ))}
      </ul>

      {caption ? <p className="text-sm leading-6 text-muted">{caption}</p> : null}
    </div>
  );
}
