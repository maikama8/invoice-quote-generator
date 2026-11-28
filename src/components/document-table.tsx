import Link from "next/link";
import { formatDisplayDate } from "@/lib/format";
import type { DocumentRow } from "@/lib/views";
import { Money } from "./money";
import { StatusPill } from "./status-pill";

export function DocumentTable({
  rows,
  hrefBase,
  endLabel,
  empty,
}: {
  rows: DocumentRow[];
  hrefBase: "/quotes" | "/invoices";
  endLabel: string;
  empty: string;
}) {
  if (rows.length === 0) {
    return <p className="register__empty">{empty}</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="data-table min-w-[42rem]">
        <thead>
          <tr>
            <th>Number</th>
            <th>Client</th>
            <th>Status</th>
            <th>Issued</th>
            <th>{endLabel}</th>
            <th className="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link href={`${hrefBase}/${row.id}`} className="ledger-link num font-bold">
                  {row.number}
                </Link>
              </td>
              <td>{row.clientName}</td>
              <td>
                <StatusPill status={row.status} />
              </td>
              <td className="num">{formatDisplayDate(row.issueDate)}</td>
              <td className="num">{formatDisplayDate(row.endDate)}</td>
              <td className="text-right font-bold">
                <Money minor={row.totalMinor} currency={row.currency} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FilterBar({
  base,
  current,
  filters,
}: {
  base: string;
  current: string;
  filters: { id: string; label: string }[];
}) {
  return (
    <div className="filters">
      {filters.map((filter) => {
        const on = current === filter.id;
        const href = filter.id === "all" ? base : `${base}?status=${filter.id}`;
        return (
          <Link
            key={filter.id}
            href={href}
            className={on ? "chip is-on" : "chip"}
            aria-current={on ? "page" : undefined}
          >
            {filter.label}
          </Link>
        );
      })}
    </div>
  );
}
