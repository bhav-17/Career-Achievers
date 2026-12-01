
import DecisionClient from "./DecisionClient";

export default async function CareerDecisionPage({
  searchParams,
}: {
  searchParams: Promise<{
    token?: string;
    intent?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <DecisionClient
      token={params.token || ""}
      initialAction={
        params.intent === "reject" ? "reject" : "approve"
      }
    />
  );
}
