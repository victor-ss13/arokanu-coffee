"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import { ChoiceGroup } from "@/components/choice-group/ChoiceGroup";
import { FormField } from "@/components/form-field/FormField";
import { RequestSummary } from "@/components/request-summary/RequestSummary";
import { lots, orderSizes, priceFor } from "@/data/lots";
import type { Dictionary } from "@/i18n/en";
import type { Locale } from "@/i18n/languages";
import { formatAltitude, formatOrderSize, formatPrice } from "@/lib/format";
import {
  findErrors,
  readRequest,
  topics,
  type CoffeeRequest,
  type RequiredField,
  type Topic,
} from "@/lib/request";
import styles from "./RequestForm.module.scss";

export type RequestTexts = Pick<Dictionary, "request" | "lots">;

type RequestFormProps = {
  locale: Locale;
  dict: RequestTexts;
  startTopic?: Topic;
  startLot?: string; // slug
};

export function RequestForm(props: RequestFormProps) {
  const { locale, dict, startTopic = "sample", startLot } = props;
  const texts = dict.request;
  const [topic, setTopic] = useState(startTopic);
  const [size, setSize] = useState(0); // position in orderSizes
  const [chosenLots, setChosenLots] = useState(startLot ? [startLot] : []);
  const [errors, setErrors] = useState<RequiredField[]>([]);
  const [request, setRequest] = useState<CoffeeRequest | null>(null); // filled after submitting
  const result = useRef<HTMLDivElement>(null);

  // The summary appears below the button, maybe off the screen
  useEffect(() => {
    if (request) result.current?.scrollIntoView({ block: "nearest" });
  }, [request]);

  const errorFor = (field: RequiredField) =>
    errors.includes(field) ? texts.errors[field] : undefined;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault(); // the browser would load another page
    const form = event.currentTarget;
    const next = readRequest(new FormData(form));
    const found = findErrors(next);
    setErrors(found);
    setRequest(found.length === 0 ? next : null);
    if (found.length > 0) form.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus();
  };

  // Any change in any field arrives here: its message and the old summary go away
  const handleChange = (event: ChangeEvent<HTMLFormElement>) => {
    const { name } = event.target;
    setErrors((current) => (name === "topic" ? [] : current.filter((field) => field !== name)));
    setRequest(null);
  };

  return (
    <form
      className={styles.form}
      method="dialog" // without JavaScript, what was typed stays out of the address
      noValidate // our messages instead of the browser's
      onSubmit={handleSubmit}
      onChange={handleChange}
    >
      <div className={styles.column}>
        <ChoiceGroup
          legend={texts.topic}
          name="topic"
          choices={topics.map((value) => ({ value, label: texts.topics[value] }))}
          selected={[topic]}
          onSelect={([value]) => setTopic(value as Topic)}
        />
        {topic === "quote" && (
          <ChoiceGroup
            legend={dict.lots.orderSize}
            name="size"
            choices={orderSizes.map((item, index) => ({
              value: String(index),
              label: formatOrderSize(dict.lots, item),
            }))}
            selected={[String(size)]}
            onSelect={([value]) => setSize(Number(value))}
          />
        )}
        {topic !== "question" && (
          <ChoiceGroup
            multiple
            legend={texts.lots}
            note={dict.lots.exampleData}
            name="lots"
            choices={lots.map((lot) => ({
              value: lot.slug,
              label: lot.name,
              detail: [
                formatAltitude(locale, lot.altitude),
                `${dict.lots.columns.grade} ${lot.grade}`,
                dict.lots.processes[lot.process],
                formatPrice(locale, priceFor(lot, orderSizes[topic === "quote" ? size : 0])),
              ].join(", "),
            }))}
            selected={chosenLots}
            onSelect={setChosenLots}
            error={errorFor("lots")}
          />
        )}
      </div>

      <div className={styles.column}>
        <fieldset className={styles.details}>
          <legend>{texts.details}</legend>
          <FormField
            label={texts.fields.name}
            name="name"
            autoComplete="name"
            required
            error={errorFor("name")}
          />
          <FormField
            label={texts.fields.company}
            name="company"
            autoComplete="organization"
            required
            error={errorFor("company")}
          />
          <FormField
            label={texts.fields.email}
            name="email"
            type="email"
            autoComplete="email"
            required
            error={errorFor("email")}
          />
          {topic !== "question" && (
            <FormField
              label={topic === "sample" ? texts.fields.address : texts.fields.port}
              name="destination"
              multiline
              autoComplete={topic === "sample" ? "street-address" : "off"}
              required
              error={errorFor("destination")}
            />
          )}
          <FormField
            label={topic === "question" ? texts.fields.question : texts.fields.message}
            name="message"
            multiline
            required={topic === "question"}
            error={errorFor("message")}
          />
        </fieldset>

        <div className={styles.send}>
          <p>{texts.demo}</p>
          <noscript>
            <p>{texts.noScript}</p>
          </noscript>
          <button type="submit">{texts.submit}</button>
          {/* Always in the page: screen readers announce what appears inside */}
          <div ref={result} className={styles.result} role="status">
            {request && <RequestSummary dict={dict} request={request} />}
          </div>
        </div>
      </div>
    </form>
  );
}

// Reads "/request?lot=ridge-select" and "/request?topic=question"
export function RequestFormFromUrl(props: { locale: Locale; dict: RequestTexts }) {
  const params = useSearchParams();
  const startTopic = topics.find((topic) => topic === params.get("topic"));
  const startLot = lots.find(({ slug }) => slug === params.get("lot"))?.slug;

  return <RequestForm {...props} startTopic={startTopic} startLot={startLot} />;
}
