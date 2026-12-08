import { createServerFn } from "@tanstack/react-start";

type GuideLead = { firstName: string; email: string; phone: string };

// Sends the free guide opt-in to GoHighLevel through an Inbound Webhook workflow.
// Set GHL_GUIDE_WEBHOOK_URL in the hosting environment to the workflow's webhook URL.
export const submitGuideLead = createServerFn({ method: "POST" }).handler(
  async ({ data }: { data: GuideLead }) => {
    if (!data || !data.firstName || !data.email || !data.phone) {
      return { success: false, error: "invalid" };
    }

    const webhookUrl = process.env.GHL_GUIDE_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("GHL_GUIDE_WEBHOOK_URL is not set. Free guide lead was not sent to GHL.");
      return { success: false, error: "not-configured" };
    }

    const digits = data.phone.replace(/\D/g, "");
    const phone = digits.length === 10 ? `+1${digits}` : `+${digits}`;

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: data.firstName.trim(),
          email: data.email.trim(),
          phone,
          source: "Free Guide: What Your Labs Aren't Telling You",
          tags: ["free guide download"],
        }),
      });
      if (!response.ok) {
        console.error(`GHL webhook error: ${response.status}`);
        return { success: false, error: "webhook-failed" };
      }
      return { success: true };
    } catch (error) {
      console.error("Error sending free guide lead to GHL:", error);
      return { success: false, error: "network" };
    }
  },
);
