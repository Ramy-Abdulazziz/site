import type { LedgerRow } from "@/content/ledger";
import RichText from "@/components/rich-text";

function RowBody({ row, showBody }: { row: LedgerRow; showBody: boolean }) {
    return (
        <>
            <span className={row.mark ? "ledger-mark" : "ledger-mark is-empty"}>
                <span className="row-nuqta" aria-hidden="true" />
                {row.mark}
            </span>
            <span className="ledger-title-block">
                {row.company ? (
                    <>
                        <span className="row-company">{row.company}</span>
                        {row.role ? (
                            <span className="row-role">{row.role}</span>
                        ) : null}
                    </>
                ) : (
                    <span className="row-title">{row.title}</span>
                )}
                {row.context ? (
                    <span className="row-context">{row.context}</span>
                ) : null}
            </span>
            {showBody ? (
                <span className="row-body">
                    <RichText text={row.body} />
                </span>
            ) : null}
            <span className="ledger-stack">
                {row.stack.map((line) => (
                    <span key={line}>{line}</span>
                ))}
            </span>
        </>
    );
}

export default function Ledger({
    rows,
    variant = "default",
}: {
    rows: LedgerRow[];
    variant?: "default" | "work";
}) {
    return (
        <div className={variant === "work" ? "ledger ledger-work" : "ledger"}>
            {rows.map((row) => (
                <div key={row.id} className="ledger-row">
                    <RowBody row={row} showBody={variant !== "work"} />
                </div>
            ))}
        </div>
    );
}
