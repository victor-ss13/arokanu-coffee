import { findLot, orderSizes } from "@/data/lots";
import type { Dictionary } from "@/i18n/en";
import { formatOrderSize } from "@/lib/format";
import type { CoffeeRequest } from "@/lib/request";
import styles from "./RequestSummary.module.scss";

type RequestSummaryProps = {
  dict: Pick<Dictionary, "request" | "lots">;
  request: CoffeeRequest;
};

// The request as the exporter would read it
export function RequestSummary({ dict, request }: RequestSummaryProps) {
  const { topic, topics, lots, fields, result } = dict.request;
  const { size } = request;

  const lines = [
    { label: topic, value: topics[request.topic] },
    {
      label: dict.lots.orderSize,
      value: size !== undefined && formatOrderSize(dict.lots, orderSizes[size]),
    },
    { label: lots, value: request.lots.map((slug) => findLot(slug).name).join(", ") },
    { label: fields.name, value: request.name },
    { label: fields.company, value: request.company },
    { label: fields.email, value: request.email },
    { label: request.topic === "quote" ? fields.port : fields.address, value: request.destination },
    {
      label: request.topic === "question" ? fields.question : fields.message,
      value: request.message,
    },
  ];

  return (
    <div className={styles.summary}>
      <h2>{result.title}</h2>
      <p>{result.text}</p>
      <dl>
        {lines
          .filter(({ value }) => value) // an empty field has no line
          .map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
      </dl>
    </div>
  );
}
