import { getStore } from "@netlify/blobs";

export default async () => {
  const store = getStore("grd-coupon-hunter");
  const status = await store.get("bot-status", {
    type: "json"
  });

  return new Response(
    JSON.stringify(status || {
      bot: "GRD Coupon Hunter",
      status: "waiting_for_first_scan",
      message: "Aguardando a primeira verificação agendada."
    }),
    {
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
};
