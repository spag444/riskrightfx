import type { Express, Request, Response } from "express";
import { eq } from "drizzle-orm";
import { users } from "../../drizzle/schema";
import { generateCertificatePDF } from "../certificate";
import { getDb } from "../db";
import { getUserFromRequest } from "./auth";

/**
 * Streams the completion certificate straight to the browser.
 *
 * Previously the PDF was uploaded to object storage and a URL returned. That
 * added a storage dependency for a file that is regenerated deterministically
 * from the student's name and completion state, so there is nothing to persist.
 */
export function registerCertificateRoute(app: Express) {
  app.get("/api/certificate", async (req: Request, res: Response) => {
    try {
      const user = await getUserFromRequest(req);
      if (!user) {
        res.status(401).json({ error: "Sign in to download your certificate" });
        return;
      }

      const db = await getDb();
      if (!db) {
        res.status(503).json({ error: "Database unavailable" });
        return;
      }

      const [row] = await db
        .select({ hasCourseAccess: users.hasCourseAccess })
        .from(users)
        .where(eq(users.id, user.id))
        .limit(1);

      if (!row?.hasCourseAccess) {
        res.status(403).json({ error: "Course access required to generate certificate" });
        return;
      }

      const studentName = user.name ?? "Student";
      const pdf = await generateCertificatePDF(studentName);
      const filename = `${studentName.replace(/\s+/g, "_")}_CFD_Certificate.pdf`;

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
      res.setHeader("Content-Length", pdf.length);
      res.setHeader("Cache-Control", "no-store");
      res.end(pdf);
    } catch (error) {
      console.error("[certificate] generation failed", error);
      res.status(500).json({ error: "Could not generate certificate. Please try again." });
    }
  });
}
