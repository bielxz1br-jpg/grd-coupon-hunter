import { getStore } from "@netlify/blobs";

export default async () => {
  const now = new Date().toISOString();
  const store = getStore("grd-coupon-hunter");

  const status = {
    bot: "GRD Coupon Hunter",
    version: "0.2.0",
    status: "waiting_for_api_credentials",
    lastRunAt: now,
    schedule: "A cada 15 minutos",
    message: "Verificação agendada executada. As integrações oficiais das lojas ainda precisam ser configuradas.",
    sources: {
      shopee: "pending",
      aliexpress: "pending",
      amazon: "pending",
      mercado_livre: "pending"
    }
  };

  await store.setJSON("bot-status", status);

  return new Response("Verificação registrada.");
};

export const config = {
  schedule: "*/15 * * * *"
};
