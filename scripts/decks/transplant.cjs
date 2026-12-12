// Kidney Transplant teaching deck
const pptxgen = require("pptxgenjs");
const path = require("path");
const {
  PALETTE, FONT, addCoverSlide, newContentSlide, addCard, addPearlBox,
  addReferencesSlide, bulletBlock,
  addCaseSlide, addCaseQuestionSlide, addCaseAnswerSlide,
} = require("./deckStyle.cjs");

const TOPIC = "Kidney Transplant";
const TOTAL = 12;

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "Dr. Cheng";
  pres.title = TOPIC;

  addCoverSlide(pres, {
    topic: "Kidney Transplant",
    subtitle: "Outpatient management of the transplant recipient",
    tagline: "Every visit: graft function, immunosuppression, infection, malignancy, CV risk.",
  });


  // 2. Why consulted + pearl
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 2, totalSlides: TOTAL,
      title: "Why we get consulted",
      subtitle: "Transplant patients are more fragile than they look. Small changes matter.",
      source: "KDIGO 2009 Care of the Kidney Transplant Recipient. AST/ASN resources.",
    });
    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.primary,
      header: "CLINIC VISIT PRIORITIES", body: "",
    });
    s.addText(bulletBlock([
      "Graft function (Cr, UACR, BP, weight)",
      "Tacrolimus trough",
      "Infection screen: BK, CMV, EBV; PJP prophylaxis",
      "Cancer: skin, PTLD, cervix, colon",
      "CV risk, DM, HTN, lipids",
      "CNI + steroid bone effects",
      "NO live vaccines on immunosuppression",
    ], { fontSize: 12, paraSpaceAfter: 7 }), {
      x: 0.7, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });
    addPearlBox(s, {
      x: 5.2, y: 1.4, w: 4.4, h: 3.6,
      label: "TEACHING PEARL",
      body: "A rising Cr in transplant is never 'mild.' Ddx: dehydration, drug interaction, BK, rejection, CNI toxicity, recurrence, obstruction. Get tac level, UACR, UA.",
    });
  }

  // 3. Immunosuppression regimen
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 3, totalSlides: TOTAL,
      title: "Standard immunosuppression",
      subtitle: "Induction → maintenance triple therapy → lifelong monitoring.",
      source: "KDIGO 2009/2020 transplant guidelines. ELITE-Symphony trial (NEJM 2007).",
    });

    const rows = [
      [
        { text: "Phase", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
        { text: "Agent", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
        { text: "Dose / target", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
        { text: "Key toxicity", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
      ],
      [
        { text: "Induction", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Basiliximab (low-risk) or anti-thymocyte globulin (high-risk)",
        "IV, peri-op",
        "ATG: cytokine release, cytopenias, infection",
      ],
      [
        { text: "Maintenance", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Tacrolimus (CNI)",
        "Pre-dose; use center goal by time and risk",
        "Nephrotoxicity, DM, tremor, HTN, hypoMg",
      ],
      [
        { text: "", options: { fill: { color: "FFFFFF" } } },
        "Mycophenolate mofetil (MMF)",
        "1 g PO BID",
        "GI (diarrhea), cytopenias, teratogen",
      ],
      [
        { text: "", options: { fill: { color: "FFFFFF" } } },
        "Prednisone (if not steroid-free)",
        "5 mg/day maintenance",
        "DM, osteoporosis, cataracts, weight gain",
      ],
      [
        { text: "Alternative", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Belatacept (CD80/86 blockade)",
        "IV infusion monthly",
        "Only in EBV-seropositive; PTLD risk in naive",
      ],
    ];

    s.addTable(rows, {
      x: 0.4, y: 1.35, w: 9.2, colW: [1.5, 3.0, 2.3, 2.4],
      rowH: [0.38, 0.5, 0.55, 0.5, 0.5, 0.5],
      border: { type: "solid", pt: 0.5, color: PALETTE.border },
      fill: { color: PALETTE.card }, fontFace: FONT.body, fontSize: 10, valign: "middle",
    });
  }

  // 4. Rising Cr in transplant — ddx
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 4, totalSlides: TOTAL,
      title: "Rising creatinine — the differential",
      subtitle: "Biopsy is the definitive answer when pre-renal and drug causes are excluded.",
      source: "KDIGO transplant recipient guideline, Ch. 9; Banff kidney classification.",
    });

    const buckets = [
      { color: PALETTE.primary, title: "PRE-RENAL / HEMODYNAMIC",
        items: "Dehydration (GI illness, poor PO), diuretics, NSAIDs, ACEi/ARB addition, sepsis" },
      { color: PALETTE.accent, title: "DRUG / TOXIC",
        items: "High tac level (check trough); cytochrome P450 3A4 (CYP3A4) interactions (azoles, macrolides, diltiazem, grapefruit); contrast; aminoglycosides" },
      { color: PALETTE.danger, title: "REJECTION  (need biopsy)",
        items: "T-cell: assess interstitial inflammation, tubulitis and arteries. Antibody-mediated: integrate tissue injury, antibody interaction and DSA. C4d may be negative." },
      { color: PALETTE.good, title: "INFECTION / VIRAL",
        items: "BK nephropathy (check BK PCR; decoy cells); CMV; pyelonephritis (allograft tender)" },
      { color: PALETTE.secondary, title: "STRUCTURAL",
        items: "Ureteral obstruction (stricture, lymphocele, stone); renal artery stenosis (refractory HTN + Cr rise); DVT/RVT" },
      { color: PALETTE.warn, title: "RECURRENT DISEASE",
        items: "IgA (most common on biopsy), FSGS (can recur within days; most graft loss), C3G/MPGN, diabetic nephropathy (years)" },
    ];

    buckets.forEach((b, i) => {
      const row = Math.floor(i / 2), col = i % 2;
      const x = 0.4 + col * 4.65, y = 1.4 + row * 1.2;
      addCard(s, { x, y, w: 4.5, h: 1.1, accent: b.color, header: b.title, body: "" });
      s.addText(b.items, {
        x: x + 0.2, y: y + 0.4, w: 4.25, h: 0.65,
        fontFace: FONT.body, fontSize: 10, color: PALETTE.charcoal, margin: 0, valign: "top",
      });
    });
  }

  // 5. Infection prophylaxis
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 5, totalSlides: TOTAL,
      title: "Infection prophylaxis and screening",
      subtitle: "Tailor to time after transplant, serostatus, regimen and rejection therapy.",
      source: "International BK (2024) and CMV (2025) consensus; KDIGO recipient guideline; AASLD HBV guidance.",
    });

    const rows = [
      [
        { text: "Pathogen", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
        { text: "Risk window", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
        { text: "Prophylaxis / screening", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, fontFace: FONT.body } },
      ],
      [
        { text: "Pneumocystis (PJP)", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "First 6–12 mo",
        "TMP-SMX per center protocol; adjust for kidney function",
      ],
      [
        { text: "CMV", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "First 3–6 mo (D+/R− highest risk)",
        "D+/R−: 6 mo renal-adjusted valganciclovir or letermovir; or preemptive monitoring",
      ],
      [
        { text: "BK virus", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Adult kidney recipients",
        "Plasma PCR monthly through month 9, then every 3 mo through year 2",
      ],
      [
        { text: "EBV / PTLD", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Lifelong (high in D+/R−)",
        "Monitor high-risk recipients per center; prompt evaluation if PTLD suspected",
      ],
      [
        { text: "Oral Candida", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Early or after intense immunosuppression",
        "Oral prophylaxis per center; review azole interactions",
      ],
      [
        { text: "HBV reactivation", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "HBsAg+ vs isolated anti-HBc+",
        "HBsAg+: antivirals. HBsAg−/anti-HBc+: monitor; prophylaxis by risk",
      ],
      [
        { text: "Flu / COVID / S. pneumo", options: { bold: true, color: PALETTE.primary, fontFace: FONT.body } },
        "Annual / per schedule",
        "Use non-live vaccines; avoid live vaccines on immunosuppression",
      ],
    ];

    s.addTable(rows, {
      x: 0.4, y: 1.35, w: 9.2, colW: [2.2, 2.8, 4.2],
      rowH: [0.38, 0.4, 0.45, 0.45, 0.4, 0.45, 0.4, 0.4],
      border: { type: "solid", pt: 0.5, color: PALETTE.border },
      fill: { color: PALETTE.card }, fontFace: FONT.body, fontSize: 9.5, valign: "middle",
    });
  }

  // 6. Tacrolimus interactions
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 6, totalSlides: TOTAL,
      title: "Tacrolimus — levels, interactions, side effects",
      subtitle: "The single most common source of transplant chaos.",
      source: "KDIGO recipient guideline; FDA Envarsus XR prescribing information, §12.3.",
    });

    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.accent,
      header: "RAISE THE LEVEL (CYP3A4 inhibitors)", body: "",
    });
    s.addText(bulletBlock([
      "Azole antifungals (fluconazole, voriconazole, posaconazole)",
      "Macrolides (erythromycin, clarithromycin — NOT azithromycin)",
      "Diltiazem, verapamil",
      "Protease inhibitors (HIV, HCV)",
      "Grapefruit juice",
      { text: "Expect tac level to rise within 48–72 h; recheck & adjust", bold: true, color: PALETTE.accent },
    ], { fontSize: 10.5, paraSpaceAfter: 5 }), {
      x: 0.7, y: 1.85, w: 4.1, h: 3.05, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.1, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.primary,
      header: "LOWER THE LEVEL (CYP3A4 inducers)", body: "",
    });
    s.addText(bulletBlock([
      "Rifampin, rifabutin",
      "Phenytoin, carbamazepine, phenobarbital",
      "St. John's wort",
      { text: "Classic side effects:", bold: true },
      "Nephrotoxicity (afferent vasoconstriction), hyperK, hypoMg, tremor, HA, new-onset DM, HTN, hair changes, alopecia (in women)",
      { text: "Draw before next dose: ~12 h for BID, ~24 h for once-daily XR.", bold: true, color: PALETTE.primary },
    ], { fontSize: 10.5, paraSpaceAfter: 5 }), {
      x: 5.4, y: 1.85, w: 4.1, h: 3.05, margin: 0, valign: "top",
    });
  }

  // 7. Malignancy surveillance
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 7, totalSlides: TOTAL,
      title: "Malignancy — the long-tail risk",
      subtitle: "Transplant recipients have 2–4× baseline cancer risk. Most cancers are preventable or detectable.",
      source: "AST Kidney Transplant Recipient cancer screening consensus.",
    });

    const cards = [
      { color: PALETTE.accent, title: "SKIN CANCER",
        body: "Most common (squamous cell carcinoma (SCC) > basal cell carcinoma (BCC)); 65× baseline for SCC. Annual dermatology. Daily SPF 30+. Self-exam. Avoid tanning beds." },
      { color: PALETTE.primary, title: "PTLD",
        body: "Often EBV-associated; may occur early or late. Weight loss, adenopathy or cytopenias warrant prompt transplant and hematology evaluation. Tissue diagnosis guides treatment." },
      { color: PALETTE.good, title: "NATIVE KIDNEY RCC",
        body: "Acquired cystic disease and long dialysis vintage raise RCC risk. Screen high-risk patients by center protocol; routine annual CT is not universal." },
      { color: PALETTE.secondary, title: "GI / CERVICAL / BREAST",
        body: "Use risk-based colorectal, breast and cervical screening. Follow immunocompromised cervical screening guidance. Review HPV vaccination status." },
    ];
    cards.forEach((c, i) => {
      const row = Math.floor(i / 2), col = i % 2;
      const x = 0.4 + col * 4.65, y = 1.4 + row * 1.85;
      addCard(s, { x, y, w: 4.5, h: 1.7, accent: c.color, header: c.title, body: c.body });
    });
  }

  // 8. Landmark trials
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 8, totalSlides: TOTAL,
      title: "Landmark transplant studies",
      subtitle: "What shapes current induction / maintenance / rejection.",
      source: "Primary study identifiers (PMIDs) on the references slide.",
    });

    const rows = [
      [
        { text: "Trial", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, align: "center" } },
        { text: "Year", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary }, align: "center" } },
        { text: "Takeaway", options: { bold: true, color: "FFFFFF", fill: { color: PALETTE.primary } } },
      ],
      ["ELITE-Symphony", "2007", "Low-dose tacrolimus arm: highest 1-year GFR and least acute rejection."],
      ["BENEFIT", "2016", "Belatacept vs cyclosporine: lower 7-year death or graft loss hazard (HR 0.57)."],
      ["BENEFIT-EXT", "2016", "Extended-criteria kidneys: better eGFR; no clear death or graft loss difference."],
      ["3C Study", "2014", "Less 6-month rejection with alemtuzumab vs basiliximab regimens (7% vs 16%)."],
      ["CAESAR", "2007", "Cyclosporine withdrawal increased biopsy-proven acute rejection at 1 year."],
      ["NKR cohort", "2020", "Paired donation: similar adjusted graft and patient survival to other living donors."],
      ["DeKAF cohort", "2019", "Late dysfunction: C4d+/DSA+ predicted worse death-censored graft survival."],
      ["MELT", "2013", "Stable recipients: once-daily LCPT noninferior to BID tacrolimus for efficacy."],
    ];

    s.addTable(rows, {
      x: 0.4, y: 1.35, w: 9.2, colW: [1.8, 0.8, 6.6],
      rowH: [0.35, 0.38, 0.4, 0.4, 0.38, 0.38, 0.38, 0.38, 0.4],
      border: { type: "solid", pt: 0.5, color: PALETTE.border },
      fill: { color: PALETTE.card }, fontFace: FONT.body, fontSize: 10, valign: "middle",
    });
  }

  // 9. Common pitfalls
  {
    const s = newContentSlide(pres, {
      topic: TOPIC, slideNumber: 9, totalSlides: TOTAL,
      title: "Common clinic mistakes",
      subtitle: "The errors that lead to rejection or hospitalization.",
      source: "Premier Nephrology teaching guide.",
    });

    addCard(s, {
      x: 0.4, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.danger,
      header: "AVOID", headerColor: PALETTE.danger, body: "",
    });
    s.addText(bulletBlock([
      "Missing drug interactions on tac",
      "Stopping PJP prophylaxis early",
      "LIVE vaccines on immunosuppression",
      "Ignoring small Cr rises",
      "No routine BK PCR",
      "Diagnosing rejection without biopsy",
      "Acting on one tac level",
    ], { fontSize: 12, paraSpaceAfter: 7 }), {
      x: 0.7, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });

    addCard(s, {
      x: 5.1, y: 1.4, w: 4.5, h: 3.6, accent: PALETTE.good,
      header: "DO INSTEAD", headerColor: PALETTE.good, body: "",
    });
    s.addText(bulletBlock([
      "Review meds at every visit (incl OTC / grapefruit)",
      "Coordinate prophylaxis with transplant center",
      "Use recommended non-live vaccines",
      "Cr ↑ → tac level, BK PCR, UA",
      "BK + CMV PCR per center schedule",
      "Biopsy if creatinine rise persists unexplained",
      "Confirm dose timing; plan prompt level checks",
    ], { fontSize: 12, paraSpaceAfter: 7 }), {
      x: 5.4, y: 1.9, w: 4.1, h: 3.0, margin: 0, valign: "top",
    });
  }



  // Clinical case — question
  addCaseQuestionSlide(pres, {
    topic: TOPIC, slideNumber: 10, totalSlides: TOTAL,
    vignette: "A 55-year-old woman is 14 months out from a kidney transplant. She takes tacrolimus 3 mg BID (prior trough 6.5), MMF 1 g BID and prednisone 5 mg daily. Creatinine has risen from 1.3 to 1.9. She started clarithromycin 3 days ago. No fever or urinary symptoms.",
    question: "What's the most likely cause of the Cr rise, and what should you check?",
  });

  // Clinical case — answer
  addCaseAnswerSlide(pres, {
    topic: TOPIC, slideNumber: 11, totalSlides: TOTAL,
    answer: "Suspect tacrolimus toxicity: clarithromycin inhibits CYP3A4. Contact the transplant team now. Check a level promptly and document the last dose; only a pre-dose sample is a trough.",
    teaching: "Review the interacting drugs and coordinate any changes and repeat levels with the transplant team. Check kidney function, potassium, hydration, urinalysis, proteinuria and plasma BK PCR; evaluate for obstruction with ultrasound. A drug interaction does not exclude rejection. A persistent unexplained rise in creatinine warrants an allograft biopsy.",
  });

  // 11. References
  addReferencesSlide(pres, {
    topic: "Kidney Transplant",
    references: {
      guidelines: [
        "KDIGO 2009 Care of the Kidney Transplant Recipient",
        "KDIGO 2020 Transplant Candidate Evaluation",
        "BK / CMV consensus: 2024 / 2025",
        "AST Cancer Screening Consensus",
        "Banff kidney classification; AASLD HBV guidance",
      ],
      trials: [
        "ELITE-Symphony — PMID 18094377",
        "BENEFIT — PMIDs 20415897, 26816011",
        "BENEFIT-EXT — PMID 27130868",
        "3C Study — PMID 25078310",
        "CAESAR — PMID 17229079",
        "NKR — PMID 31992572",
        "DeKAF / MELT — PMIDs 30506642 / 23279614",
      ],
    },
    uptodateTopics: [
      "Evaluation of acute kidney allograft dysfunction",
      "Pharmacology and side effects of calcineurin inhibitors",
      "BK polyomavirus-associated nephropathy",
      "Infection after kidney transplantation",
      "Kidney transplantation in adults: Immunosuppression maintenance",
    ],
  });

  const outPath = path.resolve(__dirname, "../../decks/07-Transplant.pptx");
  await pres.writeFile({ fileName: outPath });
  console.log("Wrote:", outPath);
}

build().catch(e => { console.error(e); process.exit(1); });
