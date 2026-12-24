export const topics = ["sample", "quote", "question"] as const;
export type Topic = (typeof topics)[number];

export type CoffeeRequest = {
  topic: Topic;
  size?: number; // position in orderSizes, only in a quote
  lots: string[]; // slugs
  name: string;
  company: string;
  email: string;
  destination: string; // the address of a sample, or the port of a quote
  message: string;
};

// The fields that can be wrong. The form shows one message for each
export type RequiredField = "lots" | "name" | "company" | "email" | "destination" | "message";

// FormData holds what the visitor typed, by the name of each field
export function readRequest(data: FormData): CoffeeRequest {
  const text = (name: string) => String(data.get(name) ?? "").trim();

  return {
    topic: topics.find((topic) => topic === data.get("topic")) ?? "sample",
    size: data.has("size") ? Number(data.get("size")) : undefined,
    lots: data.getAll("lots").map(String),
    name: text("name"),
    company: text("company"),
    email: text("email"),
    destination: text("destination"),
    message: text("message"),
  };
}

// In the order of the page, so the first one is where the visitor goes back to
export function findErrors(request: CoffeeRequest): RequiredField[] {
  const isQuestion = request.topic === "question";
  const errors: RequiredField[] = [];

  if (!isQuestion && request.lots.length === 0) errors.push("lots");
  if (!request.name) errors.push("name");
  if (!request.company) errors.push("company");
  if (!/^\S+@\S+\.\S+$/.test(request.email)) errors.push("email");
  if (!isQuestion && !request.destination) errors.push("destination");
  if (isQuestion && !request.message) errors.push("message");
  return errors;
}
