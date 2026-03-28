import Stripe from "stripe";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import { users } from "../drizzle/schema";
import { CFD_COURSE } from "./products";
import { generateCertificatePDF } from "./certificate";
import { storagePut } from "./storage";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2026-03-25.dahlia",
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  course: router({
    // Check if the logged-in user has paid course access
    myAccess: protectedProcedure.query(async ({ ctx }) => {
      const db = await getDb();
      if (!db) return { hasAccess: false };
      const result = await db
        .select({ hasCourseAccess: users.hasCourseAccess })
        .from(users)
        .where(eq(users.id, ctx.user.id))
        .limit(1);
      return { hasAccess: result[0]?.hasCourseAccess ?? false };
    }),

    // Create a Stripe Checkout Session for the CFD course
    createCheckoutSession: protectedProcedure
      .input(z.object({ origin: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const session = await stripe.checkout.sessions.create({
          mode: "payment",
          payment_method_types: ["card"],
          customer_email: ctx.user.email ?? undefined,
          allow_promotion_codes: true,
          line_items: [
            {
              price_data: {
                currency: CFD_COURSE.currency,
                unit_amount: CFD_COURSE.amountCents,
                product_data: {
                  name: CFD_COURSE.name,
                  description: CFD_COURSE.description,
                },
              },
              quantity: 1,
            },
          ],
          client_reference_id: ctx.user.id.toString(),
          metadata: {
            user_id: ctx.user.id.toString(),
            customer_email: ctx.user.email ?? "",
            customer_name: ctx.user.name ?? "",
          },
          success_url: `${input.origin}/course?payment=success`,
          cancel_url: `${input.origin}/?payment=cancelled`,
        });
        return { url: session.url };
      }),
  }),

  certificate: router({
    // Generate and return a signed download URL for the completion certificate
    generate: protectedProcedure.mutation(async ({ ctx }) => {
      // Verify the user has completed the course (has paid access)
      const db = await getDb();
      if (!db) throw new Error("Database unavailable");
      const result = await db
        .select({ hasCourseAccess: users.hasCourseAccess })
        .from(users)
        .where(eq(users.id, ctx.user.id))
        .limit(1);
      if (!result[0]?.hasCourseAccess) {
        throw new Error("Course access required to generate certificate");
      }

      const studentName = ctx.user.name ?? "Student";
      const pdfBuffer = await generateCertificatePDF(studentName);

      // Upload to S3 with a user-specific key
      const key = `certificates/user-${ctx.user.id}-cfd-certificate.pdf`;
      const { url } = await storagePut(key, pdfBuffer, "application/pdf");

      return { url, name: `${studentName.replace(/\s+/g, "_")}_CFD_Certificate.pdf` };
    }),
  }),
});

export type AppRouter = typeof appRouter;
