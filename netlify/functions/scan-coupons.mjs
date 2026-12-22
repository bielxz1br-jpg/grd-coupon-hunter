export default async () => {
  const now = new Date().toISOString();

  console.log("GRD Coupon Hunter: verificação agendada", now);

  return new Response(
    JSON.stringify({
      bot: "GRD Coupon Hunter",
      status: "scheduler_running",
      lastRunAt: now,
      message: "Agendador executado. Integrações oficiais ainda pendentes."
    }),
    {
      headers: { "Content-Type": "application/json" }
    }
  );
};

export const config = {
  schedule: "*/15 * * * *"
};
