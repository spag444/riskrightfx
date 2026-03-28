// ============================================================
// CERTIFICATE GENERATOR — RiskRight FX CFD Trading Course
// Generates a premium A4 landscape PDF completion certificate
// ============================================================

import PDFDocument from "pdfkit";

export async function generateCertificatePDF(studentName: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      layout: "landscape",
      margin: 0,
    });

    const chunks: Buffer[] = [];
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const W = 841.89; // A4 landscape width (pt)
    const H = 595.28; // A4 landscape height (pt)

    // ── Background ──────────────────────────────────────────
    doc.rect(0, 0, W, H).fill("#0D1117");

    // Gold border frame
    const MARGIN = 28;
    doc
      .rect(MARGIN, MARGIN, W - MARGIN * 2, H - MARGIN * 2)
      .lineWidth(2)
      .stroke("#C9A84C");

    // Inner thin border
    const INNER = 36;
    doc
      .rect(INNER, INNER, W - INNER * 2, H - INNER * 2)
      .lineWidth(0.5)
      .stroke("rgba(201,168,76,0.35)");

    // ── Decorative corner ornaments ──────────────────────────
    const cornerSize = 24;
    const corners = [
      [MARGIN + 8, MARGIN + 8],
      [W - MARGIN - 8 - cornerSize, MARGIN + 8],
      [MARGIN + 8, H - MARGIN - 8 - cornerSize],
      [W - MARGIN - 8 - cornerSize, H - MARGIN - 8 - cornerSize],
    ] as const;

    corners.forEach(([x, y]) => {
      doc.rect(x, y, cornerSize, cornerSize).lineWidth(1).stroke("#C9A84C");
    });

    // ── Top badge ────────────────────────────────────────────
    const badgeY = 72;
    doc
      .fontSize(8)
      .fillColor("#C9A84C")
      .font("Helvetica-Bold")
      .text("RISKRIGHT FX  ·  OFFICIAL CERTIFICATE", 0, badgeY, {
        align: "center",
        width: W,
        characterSpacing: 3,
      });

    // Horizontal rule under badge
    doc
      .moveTo(W / 2 - 120, badgeY + 18)
      .lineTo(W / 2 + 120, badgeY + 18)
      .lineWidth(0.5)
      .stroke("rgba(201,168,76,0.4)");

    // ── Main heading ─────────────────────────────────────────
    doc
      .fontSize(42)
      .fillColor("#FFFFFF")
      .font("Helvetica-Bold")
      .text("Certificate of Completion", 0, 110, { align: "center", width: W });

    // ── Sub-heading ──────────────────────────────────────────
    doc
      .fontSize(11)
      .fillColor("rgba(255,255,255,0.5)")
      .font("Helvetica")
      .text("This is to certify that", 0, 172, { align: "center", width: W, characterSpacing: 1 });

    // ── Student name ─────────────────────────────────────────
    doc
      .fontSize(36)
      .fillColor("#C9A84C")
      .font("Helvetica-BoldOblique")
      .text(studentName, 0, 200, { align: "center", width: W });

    // Gold underline for name
    const nameWidth = doc.widthOfString(studentName);
    const nameX = (W - Math.min(nameWidth, 400)) / 2;
    doc
      .moveTo(nameX, 244)
      .lineTo(nameX + Math.min(nameWidth, 400), 244)
      .lineWidth(1)
      .stroke("#C9A84C");

    // ── Course description ───────────────────────────────────
    doc
      .fontSize(11)
      .fillColor("rgba(255,255,255,0.6)")
      .font("Helvetica")
      .text("has successfully completed all 19 modules of the", 0, 258, {
        align: "center",
        width: W,
        characterSpacing: 0.5,
      });

    doc
      .fontSize(18)
      .fillColor("#FFFFFF")
      .font("Helvetica-Bold")
      .text("CFD Trading Course: Zero to Pro", 0, 280, { align: "center", width: W });

    doc
      .fontSize(10)
      .fillColor("rgba(255,255,255,0.4)")
      .font("Helvetica")
      .text(
        "Covering CFD Fundamentals · Risk Management · Technical Analysis · Smart Money Concepts · Trading Psychology",
        0,
        308,
        { align: "center", width: W, characterSpacing: 0.3 }
      );

    // ── Divider ──────────────────────────────────────────────
    doc
      .moveTo(W / 2 - 200, 334)
      .lineTo(W / 2 + 200, 334)
      .lineWidth(0.5)
      .stroke("rgba(201,168,76,0.3)");

    // ── Issue date ───────────────────────────────────────────
    const issueDate = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    doc
      .fontSize(9)
      .fillColor("rgba(255,255,255,0.35)")
      .font("Helvetica")
      .text(`Issued: ${issueDate}`, 0, 346, { align: "center", width: W, characterSpacing: 1 });

    // ── Signature line ───────────────────────────────────────
    const sigX = W / 2 - 80;
    doc
      .moveTo(sigX, 490)
      .lineTo(sigX + 160, 490)
      .lineWidth(0.5)
      .stroke("rgba(201,168,76,0.5)");

    doc
      .fontSize(9)
      .fillColor("#C9A84C")
      .font("Helvetica-Bold")
      .text("@riskrightfx", sigX, 496, { width: 160, align: "center" });

    doc
      .fontSize(8)
      .fillColor("rgba(255,255,255,0.3)")
      .font("Helvetica")
      .text("Course Instructor", sigX, 510, { width: 160, align: "center" });

    // ── Bottom tagline ───────────────────────────────────────
    doc
      .fontSize(7.5)
      .fillColor("rgba(255,255,255,0.2)")
      .font("Helvetica")
      .text("riskfxcourse-hfu5eaqf.manus.space  ·  All rights reserved", 0, H - 50, {
        align: "center",
        width: W,
        characterSpacing: 1,
      });

    doc.end();
  });
}
