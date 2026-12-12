// Hepatorenal Syndrome teaching deck
const pptxgen = require("pptxgenjs");
const path = require("path");
const {
  PALETTE, FONT, addCoverSlide, newContentSlide, addCard, addPearlBox,
  addReferencesSlide, bulletBlock,
  addCaseSlide, addCaseQuestionSlide, addCaseAnswerSlide,
} = require("./deckStyle.cjs");

const TOPIC = "Hepatorenal Syndrome";
const TOTAL = 12;

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Dr. Cheng";
  pres.title = TOPIC;

  addCoverSlide(pres, {
    topic: "Hepatorenal Syndrome",
    subtitle: "AKI in cirrhosis: what is the primary driver?",
    tagline: "Assess perfusion and volume, look for infection, and identify competing causes. Mixed injury is possible.",
  });


  // 2. Why consulted + pearl
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 2, totalSlides: TOTAL,
      title: "Why we get consulted",
      subtitle: "Rising Cr in a cirrhotic with ascites — primary team wants the HRS call.",
      source: "ICA-Acute Disease Quality Initiative (ADQI) 2024 hepatorenal syndrome with acute kidney injury (HRS-AKI) Consensus. American Association for the Study of Liver Diseases (AASLD) 2021 ascites guideline.",
    });
    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.primary,
      header: "CONSULT TRIGGERS", body: "",
    });
    s.addText(bulletBlock([
      "AKI in cirrhotic with ascites",
      "Refractory ascites + rising Cr",
      "Volume status and response if fluid indicated",
      "Terlipressin vs midodrine/octreotide",
      "KRT: bridge or futile?",
      "Transplant / MELD trajectory",
      "SBP screen + treatment",
    ], { fontSize: 12, paraSpaceAfter: 7 }), {
      x: 0.7, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });
    addPearlBox(s, {
      x: 5.2, y: 1.4, w: 4.4, h: 3.6,
      label: "TEACHING PEARL",
      body: "HRS is never the first answer. Most AKI in cirrhosis is prerenal or ATN — HRS ~12%. Rule out everything else first. Paracentesis to exclude SBP is mandatory.",
    });
  }

  // 3. AKI differential in cirrhosis
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 3, totalSlides: TOTAL,
      title: "AKI in cirrhosis — the differential",
      subtitle: "Always walk through every cause before calling HRS.",
      source: "ICA-ADQI 2024 Consensus. UpToDate: Hepatorenal syndrome in adults (2026).",
    });

    const buckets = [
      { color: PALETTE.primary, title: "PRE-RENAL (~44%)",
        body: "GI bleed, over-diuresis, large-volume paracentesis without albumin, lactulose diarrhea, poor PO. Responds to volume/albumin." },
      { color: PALETTE.accent, title: "ATN (~30%)",
        body: "Sepsis (SBP, cellulitis, UTI), contrast, nephrotoxins. Does NOT respond to volume alone; muddy brown casts." },
      { color: PALETTE.danger, title: "HRS (~12%)",
        body: "Physiologic: splanchnic vasodilation → systemic hypotension → renal vasoconstriction. DIAGNOSIS OF EXCLUSION." },
      { color: PALETTE.warn, title: "POST-RENAL",
        body: "Uncommon. Tense ascites can rarely obstruct. Always get an ultrasound." },
      { color: PALETTE.good, title: "GN / INTRINSIC",
        body: "IgA (alcoholic cirrhosis), HCV → cryo/MPGN, HBV → membranous. Check UA + serologies." },
      { color: PALETTE.secondary, title: "DRUG / TOXIC",
        body: "NSAIDs (especially toxic in cirrhosis), aminoglycosides, vancomycin, ACE inhibitors in borderline." },
    ];

    buckets.forEach((b, i) => {
      const row = Math.floor(i / 2), col = i % 2;
      const x = 0.4 + col * 4.65, y = 1.4 + row * 1.2;
      addCard(s, { x, y, w: 4.5, h: 1.1, accent: b.color, header: b.title, body: "" });
      s.addText(b.body, {
        x: x + 0.2, y: y + 0.4, w: 4.25, h: 0.65,
        fontFace: FONT.body, fontSize: 10, color: PALETTE.charcoal, margin: 0, valign: "top",
      });
    });
  }

  // 4. Diagnostic criteria
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 4, totalSlides: TOTAL,
      title: "HRS-AKI diagnostic criteria (ICA-ADQI 2024)",
      subtitle: "All criteria must be met. Concurrent kidney disease does not exclude HRS-AKI.",
      source: "International Club of Ascites / ADQI 2024 Consensus.",
    });

    const steps = [
      { n: "1", body: "Cirrhosis with ascites (both required; HRS does not occur without ascites)." },
      { n: "2", body: "Cr ↑ ≥0.3 mg/dL in 48 h or ≥50% in 7 d, or urine output ≤0.5 mL/kg/h for ≥6 h." },
      { n: "3", body: "No improvement in Cr and/or urine output within 24 h after adequate resuscitation, when indicated. No mandatory 48-h albumin trial." },
      { n: "4", body: "No strong evidence of a different primary cause, such as septic shock requiring pressors, obstruction, drug toxicity or acute GN." },
      { n: "5", body: "HRS-AKI can coexist with CKD, mild proteinuria, hematuria, or tubular injury — the key is whether another cause better explains the AKI." },
    ];

    steps.forEach((row, i) => {
      const y = 1.35 + i * 0.72;
      s.addShape("ellipse", {
        x: 0.45, y: y + 0.08, w: 0.45, h: 0.45,
        fill: { color: PALETTE.primary }, line: { type: "none" },
      });
      s.addText(row.n, {
        x: 0.45, y: y + 0.08, w: 0.45, h: 0.45,
        fontFace: FONT.title, fontSize: 18, bold: true, color: "FFFFFF",
        align: "center", valign: "middle", margin: 0,
      });
      s.addShape("rect", {
        x: 1.05, y: y, w: 8.55, h: 0.62,
        fill: { color: PALETTE.card }, line: { color: PALETTE.border, width: 0.5 },
      });
      s.addText(row.body, {
        x: 1.2, y: y + 0.05, w: 8.3, h: 0.55,
        fontFace: FONT.body, fontSize: 10.5, color: PALETTE.charcoal, margin: 0, valign: "middle",
      });
    });
  }

  // 5. SBP screening
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 5, totalSlides: TOTAL,
      title: "SBP — the precipitant you must rule out",
      subtitle: "Diagnostic paracentesis on every cirrhotic with AKI. Treat before you search for HRS.",
      source: "AASLD 2021 ascites guideline. UpToDate: SBP diagnosis & treatment (2026).",
    });

    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.danger,
      header: "WHO NEEDS PARACENTESIS", headerColor: PALETTE.danger, body: "",
    });
    s.addText(bulletBlock([
      "Any cirrhotic with ascites AND any of:",
      "  – Admission with AKI or fever or abdominal pain",
      "  – Encephalopathy, GI bleed, or new leukocytosis",
      "  – Unexplained clinical deterioration",
      { text: "Diagnostic threshold: ascitic PMN ≥250/µL", bold: true, color: PALETTE.danger },
      "Send: cell count + diff, albumin (serum-ascites albumin gradient (SAAG)), culture in blood culture bottles",
      "Do NOT wait for labs before empiric therapy if high suspicion",
    ], { fontSize: 10.5, paraSpaceAfter: 4 }), {
      x: 0.7, y: 1.85, w: 4.1, h: 3.05, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.1, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.primary,
      header: "TREATMENT", body: "",
    });
    s.addText(bulletBlock([
      "Empiric: ceftriaxone 2 g IV daily × 5–7 days",
      "Tailor to cultures, local resistance and recent antibiotics",
      { text: "High-risk SBP: albumin 1.5 g/kg day 1, 1 g/kg day 3. Monitor volume.", bold: true, color: PALETTE.primary },
      "Reassess nonselective beta blockers if hypotension or HRS-AKI",
      "Stop diuretics if AKI present",
      "Secondary prophylaxis: norfloxacin or SMX-TMP daily",
    ], { fontSize: 10.5, paraSpaceAfter: 4 }), {
      x: 5.4, y: 1.85, w: 4.1, h: 3.05, margin: 0, valign: "top",
    });
  }

  // 6. Treatment
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 6, totalSlides: TOTAL,
      title: "HRS-AKI treatment",
      subtitle: "Check oxygenation and ischemia before terlipressin. Assess volume daily.",
      source: "U.S. TERLIVAZ prescribing information §§ 2, 4, 5; ICA-ADQI 2024; CONFIRM (NEJM 2021).",
    });

    const rows = [
      [
        { text: "Option", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
        { text: "Regimen", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
        { text: "Setting", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
      ],
      [
        { text: "Terlipressin  (Terlivaz)", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "0.85 mg IV q6h. Day 4 vs baseline Cr: flat/rising → stop; fall <30% → may increase to 1.7 mg q6h; fall ≥30% → same dose.",
        { text: "Continuous pulse ox. Stop if SpO₂ <90%. Avoid in hypoxia, worsening breathing or active ischemia.", options: { italic: true } },
      ],
      [
        { text: "Norepinephrine  (ICU)", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "0.5–3 mg/h IV to target MAP rise by 10 mmHg",
        "ICU option if terlipressin contraindicated or unavailable",
      ],
      [
        { text: "Midodrine + octreotide + albumin", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Midodrine 7.5 mg PO TID (titrate to 12.5) + octreotide 100 µg SC TID + albumin 20–40 g/day",
        "Only if terlipressin unsuitable and ICU norepinephrine not feasible",
      ],
      [
        { text: "Albumin (adjunct)", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "20–25% albumin, often 20–40 g/day; adjust daily",
        "Withhold immediately for fluid overload",
      ],
      [
        { text: "KRT", options: { bold: true, color: PALETTE.accent, fontFace: FONT.body } },
        "Standard AEIOU indications",
        "Individualize to prognosis, goals and transplant plan",
      ],
      [
        { text: "TIPS", options: { bold: true, color: PALETTE.accent, fontFace: FONT.body } },
        "Selected refractory ascites; not routine for HRS-AKI",
        "Worsens encephalopathy; MELD must be favorable",
      ],
      [
        { text: "Liver transplant", options: { bold: true, color: PALETTE.good, fontFace: FONT.body } },
        "Definitive",
        "Kidney often recovers; occasionally combined simultaneous liver-kidney transplant (SLK)",
      ],
    ];

    s.addTable(rows, {
      x: 0.4, y: 1.35, w: 9.2, colW: [2.2, 3.8, 3.2],
      rowH: [0.35, 0.5, 0.4, 0.55, 0.4, 0.4, 0.4, 0.4],
      border: { type: "solid", pt: 0.5, color: PALETTE.border },
      fill: { color: PALETTE.card }, fontFace: FONT.body, fontSize: 9, valign: "middle",
    });
  }

  // 7. Prognosis & transplant
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 7, totalSlides: TOTAL,
      title: "Prognosis and transplant candidacy",
      subtitle: "HRS is a sign of end-stage liver disease. MELD captures it; transplant is the answer.",
      source: "UpToDate: Liver transplant in cirrhosis with AKI (2026).",
    });

    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.accent,
      header: "PROGNOSIS", body: "",
    });
    s.addText(bulletBlock([
      "Without transplant: median survival weeks to months",
      "Acute HRS (AKI): worse than non-acute HRS (CKD-like)",
      "Need for KRT predicts high mortality without transplant",
      { text: "CONFIRM: verified reversal 32% vs 17%; no proven survival benefit.", bold: true, color: PALETTE.accent },
      "Respiratory deaths by 90 days: 11% vs 2% (CONFIRM)",
      "Terlipressin: stop per response or toxicity; 14 days maximum.",
    ], { fontSize: 10.5, paraSpaceAfter: 4 }), {
      x: 0.7, y: 1.85, w: 4.1, h: 3.05, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.1, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.good,
      header: "SIMULTANEOUS LIVER-KIDNEY (SLK)", body: "",
    });
    s.addText(bulletBlock([
      "Review sustained kidney dysfunction with the transplant team",
      { text: "UNOS SLK criteria (2017): any of—", bold: true },
      "  – CKD: GFR ≤ 60 for > 90 d PLUS dialysis or GFR ≤ 30 at listing",
      "  – Sustained AKI: dialysis at least weekly for 6 weeks",
      "  – Or GFR/CrCl ≤25 at least weekly for 6 weeks",
      "  – Or a combination documented weekly for 6 weeks",
      "  – Specific metabolic diseases, e.g. primary hyperoxaluria",
      "Multidisciplinary review + transplant center decision",
    ], { fontSize: 10, paraSpaceAfter: 3 }), {
      x: 5.4, y: 1.85, w: 4.1, h: 3.05, margin: 0, valign: "top",
    });
  }

  // 8. Landmark trials
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 8, totalSlides: TOTAL,
      title: "Landmark trials in HRS",
      subtitle: "What changed practice — and what's still unknown.",
      source: "Full citations on references slide.",
    });

    const rows = [
      [
        { text: "Trial", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, align: "center" } },
        { text: "Year", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, align: "center" } },
        { text: "Takeaway", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary } } },
      ],
      ["Sort et al.",      "1999", "Cefotaxime + albumin vs cefotaxime in SBP: less renal impairment and death."],
      ["OT-0401",          "2008", "Treatment success: 25% vs 12.5%; primary result not significant."],
      ["REVERSE",          "2016", "Confirmed reversal: 19.6% vs 13.1% with placebo (P = .22)."],
      ["CONFIRM",          "2021", "Terlipressin + albumin vs placebo + albumin — verified HRS reversal 32% vs 17%. FDA approval 2022."],
      ["Cavallin et al.",  "2016", "Terlipressin continuous infusion vs boluses — similar efficacy, fewer AEs."],
      ["MARS / Prometheus", "2012", "Artificial liver support — no survival benefit in HRS."],
    ];

    s.addTable(rows, {
      x: 0.4, y: 1.35, w: 9.2, colW: [1.8, 0.8, 6.6],
      rowH: [0.35, 0.4, 0.45, 0.45, 0.55, 0.45, 0.4],
      border: { type: "solid", pt: 0.5, color: PALETTE.border },
      fill: { color: PALETTE.card }, fontFace: FONT.body, fontSize: 10, valign: "middle",
    });
  }

  // 9. Common pitfalls
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 9, totalSlides: TOTAL,
      title: "Common pitfalls",
      subtitle: "The errors that lead to missed SBP, missed alternative diagnoses, or terlipressin harm.",
      source: "Premier Nephrology teaching guide.",
    });

    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.danger,
      header: "AVOID", headerColor: PALETTE.danger, body: "",
    });
    s.addText(bulletBlock([
      "Calling HRS without paracentesis",
      "Giving albumin for 48 h by default",
      "Skipping renal US",
      "Starting terlipressin in hypoxia",
      "Ignoring UA (RBC casts = GN)",
      "Trusting FeNa in cirrhosis",
      "Delay in transplant referral",
    ], { fontSize: 12, paraSpaceAfter: 7 }), {
      x: 0.7, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.1, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.good,
      header: "DO INSTEAD", headerColor: PALETTE.good, body: "",
    });
    s.addText(bulletBlock([
      "Tap hospitalized patients with ascites",
      "Reassess within 24 h; fluids only if indicated",
      "Renal US, UA, proteinuria",
      "Check SpO₂, overload and ischemia",
      "Bland UA supports HRS",
      "Assess for mixed causes of AKI",
      "Notify transplant team day 1",
    ], { fontSize: 12, paraSpaceAfter: 7 }), {
      x: 5.4, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });
  }



  // Clinical case — question
  addCaseQuestionSlide(pres, {
    topic: TOPIC, slideNumber: 10, totalSlides: TOTAL,
    vignette: "A 58-year-old woman with alcohol-related cirrhosis (MELD 22), ascites on furosemide/spironolactone, admitted with decreasing UOP. BP 92/58, HR 98. Cr 2.4 (1.1 three days ago). Ascites tap: PMN 80/µL, culture pending. UA: bland, < 200 mg/day protein. US: normal kidneys. Diuretics held; albumin given for suspected low effective arterial volume; Cr still 2.4 at 24 h. Perfusion stable; SpO₂ 97%, no ischemia or pulmonary edema.",
    question: "Does she meet HRS-AKI criteria, and what's the next step?",
  });

  // Clinical case — answer
  addCaseAnswerSlide(pres, {
    topic: TOPIC, slideNumber: 11, totalSlides: TOTAL,
    answer: "Likely HRS-AKI. No improvement within 24 h after indicated resuscitation, no shock and no strong alternative primary cause. Involve hepatology now. Start terlipressin with volume-adjusted albumin after safety checks.",
    teaching: "Use continuous pulse oximetry. Do not start with hypoxia, worsening respiratory symptoms or ongoing coronary, peripheral or mesenteric ischemia. Stop for hypoxia, SpO₂ <90% or worsening respiratory symptoms. Withhold albumin for fluid overload. Day 4: stop terlipressin if Cr has not fallen from pretreatment baseline. Treat until 24 h after two consecutive Cr values ≤1.5 mg/dL at least 2 h apart, up to 14 days. Reassess for competing causes if not responding.",
  });

  // 11. References
  addReferencesSlide(pres, {
    topic: "Hepatorenal Syndrome",
    references: {
      guidelines: [
        "ICA-ADQI 2024 HRS-AKI Consensus",
        "AASLD 2021 Ascites in Cirrhosis",
        "U.S. TERLIVAZ prescribing information, §§ 2, 4–5",
        "United Network for Organ Sharing (UNOS) SLK Allocation Policy (2017)",
      ],
      trials: [
        "Sort et al. — NEJM 1999 (SBP albumin)",
        "OT-0401 — Gastroenterology 2008",
        "REVERSE — Gastroenterology 2016",
        "CONFIRM — NEJM 2021",
        "Cavallin et al. — Hepatology 2016",
        "MARS / Prometheus — Hepatology 2012",
      ],
    },
    uptodateTopics: [
      "Hepatorenal syndrome in adults: Pathogenesis and diagnosis",
      "Hepatorenal syndrome in adults: Treatment",
      "Spontaneous bacterial peritonitis in adults",
      "Liver transplantation in cirrhosis with AKI",
    ],
  });

  const outPath = path.resolve(__dirname, "../../decks/09-HRS.pptx");
  await pres.writeFile({ fileName: outPath });
  console.log("Wrote:", outPath);
}

build().catch(e => { console.error(e); process.exit(1); });
