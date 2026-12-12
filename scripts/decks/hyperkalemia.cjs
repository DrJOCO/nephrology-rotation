// Hyperkalemia teaching deck
const pptxgen = require("pptxgenjs");
const path = require("path");
const {
  PALETTE, FONT, iconToBase64Png,
  addCoverSlide, newContentSlide, addCard, addPearlBox,
  addReferencesSlide, bulletBlock,
  addCaseSlide, addCaseQuestionSlide, addCaseAnswerSlide,
} = require("./deckStyle.cjs");

const { FaBolt, FaShieldAlt, FaArrowDown, FaTrash,
        FaExclamationTriangle, FaHeartbeat } = require("react-icons/fa");

const TOPIC = "Hyperkalemia";
const TOTAL = 12;

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Dr. Cheng";
  pres.title = TOPIC;

  const icons = {
    shield: await iconToBase64Png(FaShieldAlt, "#" + PALETTE.primary),
    arrow:  await iconToBase64Png(FaArrowDown, "#" + PALETTE.warn),
    trash:  await iconToBase64Png(FaTrash, "#" + PALETTE.good),
    bolt:   await iconToBase64Png(FaBolt, "#" + PALETTE.accent),
    alert:  await iconToBase64Png(FaExclamationTriangle, "#" + PALETTE.danger),
    heart:  await iconToBase64Png(FaHeartbeat, "#" + PALETTE.accent),
  };

  // SLIDE 1: COVER
  addCoverSlide(pres, {
    topic: "Hyperkalemia",
    subtitle: "The three-phase approach: stabilize, shift, remove",
    tagline: "Calcium stabilizes the myocardium — it does NOT lower the potassium.",
  });


  // SLIDE 2: Why we get consulted + pearl
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 2, totalSlides: TOTAL,
      title: "Why we get consulted",
      subtitle: "Assess severity, speed of rise and cardiac risk together.",
      source: "UK Kidney Association (UKKA), adult hyperkalaemia guideline, 2026 update.",
    });
    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.primary,
      header: "TRIGGERS FOR CONSULT", body: "",
    });
    s.addText(bulletBlock([
      "K ≥ 6.0 or hyperkalemic ECG changes",
      "Refractory despite medical therapy",
      "ESRD / CKD-5 needing KRT",
      "Hyperkalemia in AKI",
      "Recurrent on RAAS / MRA",
      "Binder selection (patiromer / SZC)",
    ], { fontSize: 13, paraSpaceAfter: 8 }), {
      x: 0.7, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });
    addPearlBox(s, {
      x: 5.2, y: 1.4, w: 4.4, h: 3.6,
      label: "TEACHING PEARL",
      body: "Get an urgent ECG and assess severity. Confirm an unexpected result in parallel. Do not delay emergency treatment while awaiting a repeat sample.",
    });
  }

  // SLIDE 3: Pseudohyperkalemia vs real
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 3, totalSlides: TOTAL,
      title: "First question: is this real?",
      subtitle: "Repeat a suspect sample promptly without delaying emergency treatment.",
      source: "UpToDate: Causes and evaluation of hyperkalemia in adults (2026).",
    });

    // Two big cards side by side
    addCard(s, {
      x: 0.4, y: 1.4, w: 4.55, h: 3.5, accent: PALETTE.warn,
      header: "PSEUDOHYPERKALEMIA  —  consider if", body: "",
    });
    s.addText(bulletBlock([
      "Hemolyzed sample (difficult draw, tourniquet)",
      "Fist clenching during phlebotomy",
      "Platelets > 400K or WBC > 50K (cells release K⁺ in tube)",
      "Delayed transport (cold → K⁺ leak)",
      "A normal ECG does not prove a lab artifact.",
      { text: "Redraw promptly. Use plasma if thrombocytosis is suspected.", bold: true, color: PALETTE.warn },
    ], { fontSize: 11, paraSpaceAfter: 4 }), {
      x: 0.7, y: 1.85, w: 4.15, h: 2.95, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.15, y: 1.4, w: 4.45, h: 3.5, accent: PALETTE.accent,
      header: "TRUE HYPERKALEMIA  —  drivers", body: "",
    });
    s.addText(bulletBlock([
      "↓ Excretion: AKI, CKD 4–5, RAAS, MRA, K-sparing diuretics, heparin, calcineurin inhibitors, trimethoprim-sulfamethoxazole (TMP-SMX)",
      "Cellular shift: acidosis, insulin deficiency (DKA), β-blockade, succinylcholine, digoxin toxicity",
      "↑ Load: tumor lysis, rhabdo, massive transfusion, K+ supplements, salt substitutes",
      "Hypoaldo: type 4 RTA (DM), adrenal insufficiency",
      { text: "Action: treat the mechanism, not just the number", bold: true, color: PALETTE.accent },
    ], { fontSize: 11, paraSpaceAfter: 4 }), {
      x: 5.45, y: 1.85, w: 4.05, h: 2.95, margin: 0, valign: "top",
    });
  }

  // SLIDE 4: ECG progression
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 4, totalSlides: TOTAL,
      title: "ECG and severity: assess both",
      subtitle: "ECG effects are unpredictable. A normal tracing does not exclude dangerous hyperkalemia.",
      source: "UKKA 2026 update, guidelines 14–17; KDIGO acute hyperkalemia conference report.",
    });

    const rows = [
      [
        { text: "K⁺ (mmol/L)", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, align: "center", valign: "middle", fontFace: FONT.body } },
        { text: "Assessment", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body, valign: "middle" } },
        { text: "Action", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body, valign: "middle" } },
      ],
      [
        { text: "5.5–5.9", options: { align: "center", bold: true, color: PALETTE.primary, fontFace: FONT.title, fontSize: 16, valign: "middle" } },
        "Mild: check trend and clinical context",
        "Repeat K⁺; review causes and medications"
      ],
      [
        { text: "6.0–6.4", options: { align: "center", bold: true, color: PALETTE.warn, fontFace: FONT.title, fontSize: 16, valign: "middle" } },
        "Moderate: urgent ECG; assess instability",
        "Consider shifting K⁺; monitor and reassess"
      ],
      [
        { text: "≥6.5", options: { align: "center", bold: true, color: PALETTE.accent, fontFace: FONT.title, fontSize: 16, valign: "middle" } },
        "Severe, even with a normal ECG",
        "Monitor, shift, remove and escalate now"
      ],
      [
        { text: "Any level", options: { align: "center", bold: true, color: PALETTE.danger, fontFace: FONT.title, fontSize: 16, valign: "middle" } },
        "Hyperkalemic ECG toxicity, e.g. wide QRS",
        "IV calcium now; shift and remove K⁺"
      ],
    ];
    s.addTable(rows, {
      x: 0.4, y: 1.35, w: 9.2, colW: [1.3, 4.2, 3.7],
      rowH: [0.4, 0.55, 0.55, 0.55, 0.55],
      border: { type: "solid", pt: 0.5, color: PALETTE.border },
      fill: { color: PALETTE.card }, fontFace: FONT.body, fontSize: 11, valign: "middle",
    });

    s.addShape("rect", {
      x: 0.4, y: 4.15, w: 9.2, h: 0.85,
      fill: { color: PALETTE.ice }, line: { color: PALETTE.secondary, width: 0.5 },
    });
    s.addText([
      { text: "Classic teaching error: ", options: { bold: true, color: PALETTE.accent } },
      { text: "waiting to treat until ECG changes appear. Some patients with K⁺ 6.0 have widened QRS; others with K⁺ 7 look normal. Treat based on rate of rise, AKI context, and ECG together — not K⁺ value alone." },
    ], {
      x: 0.6, y: 4.22, w: 8.9, h: 0.7,
      fontFace: FONT.body, fontSize: 11, color: PALETTE.charcoal, margin: 0, valign: "middle",
    });
  }

  // SLIDE 5: Three-phase framework
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 5, totalSlides: TOTAL,
      title: "Three phases — don't mix them up",
      subtitle: "Phase 1 protects the heart. Phase 2 buys time. Phase 3 removes the potassium.",
      source: "UpToDate: Treatment and prevention of hyperkalemia in adults (2026).",
    });

    const phases = [
      { n: "1", title: "STABILIZE", icon: icons.shield, color: PALETTE.primary,
        body: "Protect the myocardium. Buys 30–60 minutes. Does NOT lower K⁺.",
      },
      { n: "2", title: "SHIFT", icon: icons.arrow, color: PALETTE.warn,
        body: "Move K⁺ intracellularly. Drops K⁺ 0.5–1.0 mEq/L for 2–6 h. Does NOT remove K⁺.",
      },
      { n: "3", title: "REMOVE", icon: icons.trash, color: PALETTE.good,
        body: "Excrete K⁺ from the body. The only definitive step.",
      },
    ];

    phases.forEach((p, i) => {
      const x = 0.4 + i * 3.15;
      const y = 1.35;
      // card
      addCard(s, { x, y, w: 3.0, h: 3.65, accent: p.color, header: "", body: "" });
      // phase number in circle
      s.addShape("ellipse", {
        x: x + 1.1, y: y + 0.3, w: 0.8, h: 0.8,
        fill: { color: p.color }, line: { type: "none" },
      });
      s.addText(p.n, {
        x: x + 1.1, y: y + 0.3, w: 0.8, h: 0.8,
        fontFace: FONT.title, fontSize: 32, bold: true, color: "FFFFFF",
        align: "center", valign: "middle", margin: 0,
      });
      s.addText(p.title, {
        x: x + 0.2, y: y + 1.2, w: 2.6, h: 0.4,
        fontFace: FONT.title, fontSize: 18, bold: true,
        color: p.color, align: "center", margin: 0,
      });
      s.addText(p.body, {
        x: x + 0.25, y: y + 1.7, w: 2.5, h: 1.9,
        fontFace: FONT.body, fontSize: 11, color: PALETTE.charcoal,
        align: "center", margin: 0, valign: "top",
      });
    });

    s.addText("Mixing phases is the classic trainee error: giving calcium and stopping, or giving insulin without a definitive removal plan.", {
      x: 0.4, y: 5.08, w: 9.2, h: 0.25,
      fontFace: FONT.body, fontSize: 10, italic: true,
      color: PALETTE.muted, align: "center", margin: 0,
    });
  }

  // SLIDE 6: Drug table
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 6, totalSlides: TOTAL,
      title: "Drugs, doses, and kinetics",
      subtitle: "Adult teaching examples only. Follow institutional dosing and monitoring protocols.",
      source: "ACEP adult hyperkalemia algorithm (calcium example); UKKA 2026 update (monitoring, HD); US binder labels.",
    });

    const rows = [
      [
        { text: "Drug", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body, valign: "middle" } },
        { text: "Dose", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body, valign: "middle" } },
        { text: "Onset / Duration", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body, valign: "middle" } },
        { text: "Notes", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body, valign: "middle" } },
      ],
      [
        { text: "Ca gluconate 10%", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "1 g (10 mL) IV per ACEP; repeat ECG at 5 min", "1–3 min / 30–60 min",
        { text: "Cardiac protection only. Repeat per protocol if ECG changes persist or recur.", options: { italic: true } },
      ],
      [
        { text: "Insulin + dextrose", options: { bold: true, color: PALETTE.warn, fontFace: FONT.body } },
        "Regular insulin 5–10 units IV + 25 g IV glucose per protocol", "10–20 min / 4–6 h",
        { text: "Higher hypoglycemia risk in CKD. Check glucose before and serially after (slide 9).", options: { italic: true } },
      ],
      [
        { text: "Albuterol", options: { bold: true, color: PALETTE.warn, fontFace: FONT.body } },
        "10–20 mg nebulized (4–8× the asthma dose)", "30 min / 2–4 h",
        { text: "Additive with insulin. Avoid in active ischemia.", options: { italic: true } },
      ],
      [
        { text: "NaHCO₃", options: { bold: true, color: PALETTE.warn, fontFace: FONT.body } },
        "Not routine; consider for significant metabolic acidosis", "Hours",
        { text: "Consider sodium and volume load. Never rely on bicarbonate alone.", options: { italic: true } },
      ],
      [
        { text: "Furosemide", options: { bold: true, color: PALETTE.good, fontFace: FONT.body } },
        "40–80 mg IV if UOP present", "30–60 min / 4–6 h",
        { text: "Removes K⁺ via urine; useless if anuric.", options: { italic: true } },
      ],
      [
        { text: "Patiromer / SZC", options: { bold: true, color: PALETTE.good, fontFace: FONT.body } },
        "Oral adjuncts; see slide 8 for outpatient dosing", "Patiromer ~7 h • SZC ~1 h",
        { text: "GI binders. Outpatient control on RAAS. Not for life-threatening hyperK.", options: { italic: true } },
      ],
      [
        { text: "Hemodialysis", options: { bold: true, color: PALETTE.good, fontFace: FONT.body } },
        "Individualize bath and duration with dialysis team", "Minutes / hours",
        { text: "Typically removes 70–100 mmol per HD session. Check for rebound.", options: { italic: true } },
      ],
    ];

    s.addTable(rows, {
      x: 0.4, y: 1.35, w: 9.2, colW: [1.6, 2.4, 1.5, 3.7],
      rowH: [0.35, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
      border: { type: "solid", pt: 0.5, color: PALETTE.border },
      fill: { color: PALETTE.card }, fontFace: FONT.body, fontSize: 9.5, valign: "middle",
    });
  }

  // SLIDE 7: Algorithm
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 7, totalSlides: TOTAL,
      title: "Urgent hyperkalemia algorithm",
      subtitle: "Act in parallel. Use your institution’s protocol; the UKKA schedule is a teaching example.",
      source: "UKKA 2026 update, guidelines 14–18; KDIGO acute hyperkalemia conference report.",
    });

    const steps = [
      { step: "1", title: "Urgent ECG and monitoring", desc: "K⁺ ≥6.5 mmol/L is an emergency even with a normal tracing. Call for help." },
      { step: "2", title: "IV calcium for ECG toxicity", desc: "Recheck ECG in 5 min. If ECG/monitor unavailable and K⁺ >6.5, consider empiric calcium." },
      { step: "3", title: "Shift", desc: "IV insulin/glucose per protocol plus nebulized albuterol. Check glucose before and serially after insulin (slide 9)." },
      { step: "4", title: "Remove", desc: "Urgent dialysis for severe hyperkalemia on maintenance HD or refractory life-threatening K⁺. Binders are not rescue therapy." },
      { step: "5", title: "Watch for rebound", desc: "UKKA example: recheck K⁺ at 1, 2, 4, 6 and 24 h or sooner if needed. Address the cause." },
    ];

    steps.forEach((s2, i) => {
      const y = 1.35 + i * 0.68;
      s.addShape("ellipse", {
        x: 0.45, y: y + 0.05, w: 0.5, h: 0.5,
        fill: { color: PALETTE.accent }, line: { type: "none" },
      });
      s.addText(s2.step, {
        x: 0.45, y: y + 0.05, w: 0.5, h: 0.5,
        fontFace: FONT.title, fontSize: 20, bold: true, color: "FFFFFF",
        align: "center", valign: "middle", margin: 0,
      });
      s.addShape("rect", {
        x: 1.1, y: y, w: 8.5, h: 0.58,
        fill: { color: PALETTE.card }, line: { color: PALETTE.border, width: 0.5 },
      });
      s.addText([
        { text: s2.title, options: { bold: true, color: PALETTE.primary, fontSize: 12, fontFace: FONT.body } },
        { text: "   " + s2.desc, options: { color: PALETTE.charcoal, fontSize: 10.5, fontFace: FONT.body } },
      ], {
        x: 1.25, y: y + 0.03, w: 8.25, h: 0.52,
        margin: 0, valign: "middle",
      });
    });
  }

  // SLIDE 8: Outpatient control
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 8, totalSlides: TOTAL,
      title: "Outpatient: preserve RAAS therapy when safe",
      subtitle: "Treat reversible causes. Reassess each drug, kidney function and potassium before restarting.",
      source: "KDIGO CKD 2024, practice points 3.6.3–3.6.5; US prescribing information; AMBER, DIAMOND, REALIZE-K.",
    });

    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.55, accent: PALETTE.primary,
      header: "REVIEW AND REASSESS", body: "",
    });
    s.addText(bulletBlock([
      "Repeat K⁺ on a non-hemolyzed sample",
      "Review K⁺ additives and salt substitutes",
      "Consider diuretic if volume status allows",
      "Address significant metabolic acidosis",
      "Review K⁺ supplements, NSAIDs, TMP-SMX",
      { text: "Consider a binder; plan repeat labs", bold: true, color: PALETTE.primary },
    ], { fontSize: 11.5, paraSpaceAfter: 5 }), {
      x: 0.7, y: 1.85, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.1, y: 1.4, w: 4.5, h: 3.55, accent: PALETTE.good,
      header: "BINDERS — PATIROMER vs SZC", body: "",
    });
    s.addText(bulletBlock([
      { text: "Patiromer: start 8.4 g PO daily. Separate interacting drugs by 3 h. Monitor Mg²⁺.", },
      { text: "SZC: non-HD, 10 g PO TID for up to 48 h initially. Chronic HD: dose only on non-HD days. Watch edema.", },
      { text: "Patiromer: AMBER and DIAMOND. SZC: REALIZE-K. Better MRA use does not prove survival benefit.", bold: true, color: PALETTE.good },
      { text: "Neither replaces emergency therapy. SPS carries a risk of intestinal necrosis.", italic: true, color: PALETTE.danger },
    ], { fontSize: 11, paraSpaceAfter: 6 }), {
      x: 5.4, y: 1.85, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });
  }

  // SLIDE 9: Pitfalls
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 9, totalSlides: TOTAL,
      title: "Common pitfalls",
      subtitle: "UKKA glucose schedule shown for teaching. Use institutional protocols in practice.",
      source: "UKKA 2026 update, guideline 17.2; KDIGO CKD 2024.",
    });

    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.danger,
      header: "AVOID", headerColor: PALETTE.danger, body: "",
    });
    s.addText(bulletBlock([
      "Forgetting the ECG",
      "Assuming calcium lowered K",
      "Bicarb without acidosis",
      "Loop in anuria",
      "Relying on a binder in an emergency",
      "Stopping RAAS without a review plan",
      "Missing insulin hypoglycemia",
    ], { fontSize: 12, paraSpaceAfter: 8 }), {
      x: 0.7, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.1, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.good,
      header: "DO INSTEAD", headerColor: PALETTE.good, body: "",
    });
    s.addText(bulletBlock([
      "Always present the ECG",
      "State: 'calcium stabilized; K still X'",
      "Check bicarb before NaHCO3",
      "Severe K⁺ + anuria: urgent HD evaluation",
      "Shift now; arrange definitive removal",
      "Reassess RAAS when safe",
      "Glucose: baseline, q30 min to 2 h, then hourly to 6 h",
    ], { fontSize: 12, paraSpaceAfter: 8 }), {
      x: 5.4, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });
  }


  // Clinical case — question
  addCaseQuestionSlide(pres, {
    topic: TOPIC, slideNumber: 10, totalSlides: TOTAL,
    vignette: "A 68-year-old woman with T2DM, CKD 3b (eGFR 35), HFrEF 30%, on lisinopril 40 mg, spironolactone 25 mg, metoprolol, and furosemide 40 mg. ER check-in K+ 6.8 after missing a week of follow-up. BP 138/80, HR 62. ECG: peaked T waves, PR 220, QRS 105 ms. Pt is asymptomatic.",
    question: "What's the immediate sequence of interventions, and what's your outpatient plan?",
  });

  // Clinical case — answer
  addCaseAnswerSlide(pres, {
    topic: TOPIC, slideNumber: 11, totalSlides: TOTAL,
    answer: "Monitor and give IV calcium now for ECG toxicity. Repeat ECG. Shift with IV insulin/glucose plus nebulized albuterol. Arrange potassium removal in parallel.",
    teaching: "Calcium protects the heart but does not lower K⁺. Follow local protocols, monitor glucose after insulin and recheck K⁺ for rebound. Consider a loop diuretic if volume status and urine output allow. Escalate urgently for dialysis if refractory. Review contributing drugs now. Once stable, reassess lisinopril and spironolactone separately, with close K⁺ and kidney function follow-up. Discuss salt substitutes and a binder if needed.",
  });

  addReferencesSlide(pres, {
    topic: "Hyperkalemia",
    references: {
      guidelines: [
        "KDIGO 2024 CKD Guideline (potassium management)",
        "UKKA adult hyperkalaemia guideline, 2026 update, §§14–18",
        "KDIGO acute hyperkalemia conference report (2020)",
        "ACEP adult hyperkalemia algorithm; US binder labels",
      ],
      trials: [
        "REALIZE-K — SZC and spironolactone in HFrEF",
        "OPAL-HK — patiromer for RAAS continuation",
        "AMBER — patiromer in resistant HTN + CKD on spiro",
        "DIAMOND — patiromer enables MRA in HFrEF",
        "HARMONIZE — SZC maintenance of normokalemia",
      ],
    },
    uptodateTopics: [
      "Causes and evaluation of hyperkalemia in adults",
      "Clinical manifestations of hyperkalemia in adults",
      "Treatment and prevention of hyperkalemia in adults",
    ],
  });

  const outPath = path.resolve(__dirname, "../../decks/02-Hyperkalemia.pptx");
  await pres.writeFile({ fileName: outPath });
  console.log("Wrote:", outPath);
}

build().catch(e => { console.error(e); process.exit(1); });
