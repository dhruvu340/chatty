import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { WebhookEvent } from "@clerk/nextjs/server";
import { Webhook } from "svix";
import { internal } from "./_generated/api";

const http = httpRouter();

const validatePayload = async (
  req: Request
): Promise<WebhookEvent | undefined> => {
  const payload = await req.text();

  const svixHeaders = {
    "svix-id": req.headers.get("svix-id") ?? "",
    "svix-timestamp": req.headers.get("svix-timestamp") ?? "",
    "svix-signature": req.headers.get("svix-signature") ?? "",
  };

  const secret = process.env.CLERK_WEBHOOK_SECRET;

  if (!secret) {
    console.error("Missing CLERK_WEBHOOK_SECRET");
    return;
  }

  const webhook = new Webhook(secret);

  try {
    const event = webhook.verify(payload, svixHeaders) as WebhookEvent;
    return event;
  } catch (err) {
    console.error("Clerk webhook verification failed", err);
    return;
  }
};

const handleClerkWebhook = httpAction(async (ctx, req) => {
  const event = await validatePayload(req);

  if (!event) {
    return new Response("Invalid webhook", {
      status: 400,
    });
  }

  switch (event.type) {
    case "user.created": {
      const existingUser = await ctx.runQuery(internal.user.get, {
        clerkId: event.data.id,
      });

      if (!existingUser) {
        await ctx.runMutation(internal.user.create, {
          username:
            `${event.data.first_name ?? ""} ${event.data.last_name ?? ""}`.trim(),
          imageUrl: event.data.image_url,
          clerkId: event.data.id,
          email: event.data.email_addresses[0]?.email_address ?? "",
        });
      }

      break;
    }

    case "user.updated": {
      await ctx.runMutation(internal.user.upsert, {
        username:
          `${event.data.first_name ?? ""} ${event.data.last_name ?? ""}`.trim(),
        imageUrl: event.data.image_url,
        clerkId: event.data.id,
        email: event.data.email_addresses[0]?.email_address ?? "",
      });

      break;
    }

    case "user.deleted": {
      if (event.data.id) {
        await ctx.runMutation(internal.user.remove, {
          clerkId: event.data.id,
        });
      }

      break;
    }

    default:
      console.log(`Unhandled Clerk event: ${event.type}`);
  }

  return new Response("OK", {
    status: 200,
  });
});

http.route({
  path: "/clerk-users-webhook",
  method: "POST",
  handler: handleClerkWebhook,
});

export default http;