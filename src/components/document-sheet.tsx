import Link from "next/link";
import { formatDisplayDate, formatRate } from "@/lib/format";
import { formatQuantity } from "@/lib/money";
import { clientContact, clientTitle, type BusinessProfile, type CommercialDocument } from "@/lib/views";
import { CopyNumber } from "./submit-button";
import { Money } from "./money";
import { StatusPill } from "./status-pill";

export function DocumentSheet({
  business,
  document,
}: {
  business: BusinessProfile;
  document: CommercialDocument;
}) {
  const discountLabel =
    document.discount.kind === "percent"
      ? `Discount (${formatRate(document.discount.basisPoints)})`
      : "Discount";

  return (
    <article className="folio">
      <header className="folio__biz">
        {business.logoDataUrl ? (
          // User-uploaded logo is a data URL. next/image does not serve those.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={business.logoDataUrl} alt="" className="folio__logo" />
        ) : null}
        <p className="folio__name">{business.tradingName}</p>
        <p className="folio__meta">{business.legalName}</p>
        <address className="folio__meta">{business.address}</address>
        <p className="folio__meta">{[business.email, business.phone].filter(Boolean).join(" · ")}</p>
        {business.tin ? <p className="folio__meta">TIN {business.tin}</p> : null}
      </header>

      <div className="invoice__head">
        <div>
          <p className="byline">{document.kind}</p>
          <p className="invoice__no num">{document.number}</p>
          {document.related ? (
            <p className="invoice__from">
              <Link href={document.related.href} className="ledger-link">
                {document.related.label}
              </Link>
            </p>
          ) : null}
        </div>
        <div className="invoice__settled">
          <StatusPill status={document.status} variant="stamp" />
          {document.kind === "invoice" ? <CopyNumber value={document.number} /> : null}
        </div>
      </div>

      <dl className="parties">
        <div className="parties__bill">
          <dt>Bill to</dt>
          <dd>
            {clientTitle(document.client)}
            {clientContact(document.client) ? (
              <>
                <br />
                {clientContact(document.client)}
              </>
            ) : null}
            <br />
            {document.client.address}
            {document.client.city ? `, ${document.client.city}` : ""}
            {document.client.country ? `, ${document.client.country}` : ""}
            {document.client.email ? (
              <>
                <br />
                {document.client.email}
              </>
            ) : null}
          </dd>
        </div>
        <div className="parties__issued">
          <dt>Issued</dt>
          <dd className="num">{formatDisplayDate(document.issueDate)}</dd>
        </div>
        <div className="parties__due">
          <dt>{document.endLabel}</dt>
          <dd className="num">{formatDisplayDate(document.endDate)}</dd>
        </div>
        <div className="parties__terms">
          <dt>Currency</dt>
          <dd>{document.currency}</dd>
        </div>
        {document.paidAt ? (
          <div className="parties__paid">
            <dt>Paid</dt>
            <dd className="num">{formatDisplayDate(document.paidAt)}</dd>
          </div>
        ) : null}
      </dl>

      <div className="overflow-x-auto">
        <table className="items">
          <caption className="sr-only">
            Line items on {document.kind} {document.number}
          </caption>
          <thead>
            <tr>
              <th scope="col">Description</th>
              <th scope="col" className="items__qty">
                Qty
              </th>
              <th scope="col" className="items__unit">
                Price
              </th>
              <th scope="col" className="items__amt">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {document.lines.map((line, index) => (
              <tr key={`${line.description}-${index}`}>
                <th scope="row">
                  <span className="items__name">{line.description}</span>
                  {line.taxable ? null : <span className="items__detail">Exempt</span>}
                </th>
                <td className="items__qty num" data-label="Qty">
                  {formatQuantity(line.quantityMilli)}
                </td>
                <td className="items__unit num" data-label="Price">
                  <Money minor={line.unitPriceMinor} currency={document.currency} />
                </td>
                <td className="items__amt num" data-label="Amount">
                  <Money minor={line.amountMinor} currency={document.currency} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="totals">
        <div className="totals__row">
          <span>Subtotal</span>
          <span className="totals__leader" aria-hidden="true" />
          <span className="totals__amt">
            <Money minor={document.totals.subtotalMinor} currency={document.currency} />
          </span>
        </div>
        {document.totals.discountMinor > 0 ? (
          <div className="totals__row">
            <span>{discountLabel}</span>
            <span className="totals__leader" aria-hidden="true" />
            <span className="totals__amt">
              −<Money minor={document.totals.discountMinor} currency={document.currency} />
            </span>
          </div>
        ) : null}
        <div className="totals__row">
          <span>
            {document.taxName} ({formatRate(document.taxRateBps)})
          </span>
          <span className="totals__leader" aria-hidden="true" />
          <span className="totals__amt">
            <Money minor={document.totals.taxMinor} currency={document.currency} />
          </span>
        </div>
        <div className="totals__row totals__row--total">
          <span>Total</span>
          <span className="totals__leader" aria-hidden="true" />
          <span className="totals__amt">
            <Money minor={document.totals.totalMinor} currency={document.currency} />
          </span>
        </div>
      </div>

      {document.notes ? (
        <section className="folio__note">
          <h2>Notes</h2>
          <p className="whitespace-pre-line">{document.notes}</p>
        </section>
      ) : null}
      {document.terms ? (
        <section className="folio__note">
          <h2>Terms</h2>
          <p className="whitespace-pre-line">{document.terms}</p>
        </section>
      ) : null}
      {business.bankAccountNumber ? (
        <section className="folio__note">
          <h2>Transfer</h2>
          <p>
            {business.bankName}
            {business.bankAccountName ? ` · ${business.bankAccountName}` : ""} · {business.bankAccountNumber}
          </p>
        </section>
      ) : null}
      {business.footerNote ? <p className="folio__foot">{business.footerNote}</p> : null}
    </article>
  );
}
