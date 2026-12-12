// ═══════════════════════════════════════════════════════════════════════
//  Clinical Case-Based Learning — Weekly Vignettes
//  17 cases across modules 1-4 (5/4/4/4), 3-4 questions each
// ═══════════════════════════════════════════════════════════════════════

export const WEEKLY_CASES = {
  1: [
    // ─── Week 1: AKI & Fluid Management ─────────────────────────────
    {
      id: "w1c1",
      title: "Fever, Flank Pain, and Hypotension",
      category: "Acute Kidney Injury",
      difficulty: "MS4 Core",
      topics: ["AKI", "Fluid Management"],
      scenario: `A 68-year-old man with a history of diabetes and hypertension presents to the emergency department with fever (39.2°C), chills, and right flank pain for two days. He has been taking less fluids orally due to nausea.

On exam, he is tachycardic (HR 112), hypotensive (BP 88/54), and has right costovertebral angle tenderness. Urinalysis shows pyuria and bacteriuria. Blood cultures are drawn.

Labs: Cr 3.8 mg/dL (1.1 four days ago), BUN 62 mg/dL, K+ 5.1 mEq/L, bicarb 18 mEq/L, lactate 4.2 mmol/L. Urine output over the past 6 hours is 80 mL.`,
      questions: [
        {
          q: "What KDIGO stage of AKI does this patient have based on the serum creatinine criteria?",
          choices: [
            "Stage 1 — Cr increase 1.5-1.9x baseline",
            "Stage 2 — Cr increase 2.0-2.9x baseline",
            "Stage 3 — Cr increase ≥3x baseline or Cr ≥4.0 mg/dL",
            "Cannot be staged without a prior 48-hour creatinine"
          ],
          answer: 2,
          explanation: "Cr 1.1 to 3.8 in four days is a rise to 3.45× baseline, meeting stage 3. Six hours of urine output without a weight cannot establish stage 3 by urine criteria."
        },
        {
          q: "What is the most appropriate initial fluid resuscitation strategy?",
          choices: [
            "0.9% saline as the preferred crystalloid in this patient",
            "Start balanced crystalloid promptly and reassess perfusion and fluid responsiveness",
            "0.45% NaCl at 250 mL/hr maintenance",
            "5% albumin 500 mL bolus"
          ],
          answer: 1,
          explanation: "The 2026 Surviving Sepsis Campaign conditionally suggests at least 30 mL/kg IV crystalloid in the first 3 hours for sepsis-induced hypoperfusion or septic shock, with volume guided by patient characteristics and frequent reassessment. Balanced crystalloid is generally preferred for initial resuscitation (exceptions include traumatic brain injury). This is not a mandatory single bolus."
        },
        {
          q: "Which reported findings support a hypoperfusion contribution to this patient’s AKI?",
          choices: [
            "BUN/Cr ratio greater than 20:1",
            "A documented FENa greater than 2%",
            "Muddy brown casts already reported on urine microscopy",
            "Hypotension and reduced oral intake"
          ],
          answer: 3,
          explanation: "Hypotension and reduced intake support hypoperfusion. The BUN/Cr ratio is about 16, and no urine sodium or FENa was supplied. Neither BUN/Cr nor FENa can establish the diagnosis alone; sepsis-associated acute tubular injury may coexist."
        },
        {
          q: "Despite 3L of IV fluids, the patient remains oliguric with rising creatinine (now 5.2). Potassium is 6.1 and ECG shows peaked T waves. What is the most urgent next step?",
          choices: [
            "Start broad-spectrum antibiotics",
            "Administer IV calcium gluconate, insulin/glucose, and consult nephrology for dialysis",
            "Order a renal ultrasound to rule out obstruction",
            "Switch to colloid resuscitation with albumin"
          ],
          answer: 1,
          explanation: "Hyperkalemia with ECG toxicity requires immediate IV calcium to stabilize the myocardium, then prompt potassium shifting and a plan for removal. Follow the local calcium and insulin/glucose protocols, repeat ECG and K⁺, and monitor glucose for delayed hypoglycemia. Arrange urgent dialysis evaluation given persistent oliguria and rising creatinine. Antibiotics and source control should proceed in parallel."
        }
      ]
    },
    {
      id: "w1c2",
      title: "CKD Patient Before Cardiac Catheterization",
      category: "Acute Kidney Injury",
      difficulty: "MS4 Applied",
      topics: ["AKI", "CKD"],
      scenario: `A 72-year-old woman with CKD stage G4 (baseline Cr 2.1, eGFR 25) and diabetes is admitted for an acute NSTEMI. Cardiology plans urgent cardiac catheterization with possible PCI.

Her current medications include metformin, lisinopril, and furosemide. She weighs 70 kg. Her morning labs show Cr 2.3, K+ 4.8, bicarb 20.

The cardiology fellow asks for your recommendations on preventing contrast-associated AKI.`,
      questions: [
        {
          q: "What is the most evidence-based strategy to prevent contrast-associated AKI in this patient?",
          choices: [
            "IV N-acetylcysteine (NAC) 600 mg BID starting 24 hours before the procedure",
            "Risk-stratified IV isotonic saline hydration when prophylaxis is indicated",
            "Prophylactic hemodialysis immediately after the procedure to remove contrast",
            "Oral mannitol to promote osmotic diuresis"
          ],
          answer: 1,
          explanation: "Proceed with urgent catheterization; do not delay NSTEMI care. At eGFR 25, individualize IV isotonic saline to hemodynamics and congestion, minimize unnecessary contrast and monitor kidney function. PRESERVE found no superiority of bicarbonate over saline or NAC over placebo. Do not dialyze solely to remove contrast."
        },
        {
          q: "Which medication is contraindicated at her baseline eGFR of 25, irrespective of the procedure?",
          choices: [
            "Lisinopril only",
            "Metformin only",
            "Metformin and furosemide",
            "All three medications"
          ],
          answer: 1,
          explanation: "Stop metformin: it is contraindicated below eGFR 30. Do not restart automatically at 48 hours if eGFR remains below 30. Furosemide and lisinopril are not routinely stopped solely because contrast is planned. Review perfusion, volume status, electrolytes and AKI risk individually."
        },
        {
          q: "Which factor most increases this patient's risk for contrast-associated AKI?",
          choices: [
            "Age over 70",
            "Baseline eGFR < 30 mL/min",
            "Diabetes mellitus",
            "Use of ACE inhibitor"
          ],
          answer: 1,
          explanation: "Severe pre-existing CKD (eGFR 25 mL/min/1.73 m²) is the most important listed risk factor. Diabetes and hemodynamic instability may add risk. IV contrast risk estimates should not be applied directly to coronary angiography. Proceed with clinically indicated urgent catheterization, minimize unnecessary contrast, and individualize isotonic hydration to volume status."
        }
      ]
    },
    {
      id: "w1c3",
      title: "Post-Surgical Oliguria",
      category: "Acute Kidney Injury",
      topics: ["AKI", "Post-Renal AKI", "Urinalysis"],
      difficulty: "MS4 Core",
      scenario: `A 55-year-old man underwent elective open abdominal aortic aneurysm repair 18 hours ago. He has been in the surgical ICU and the nurse calls you because his urine output has been 15 mL/hr for the past 4 hours (total 60 mL).

Pre-op: Cr 0.9, current Cr 1.4. He received 4 units PRBCs intra-operatively and his estimated blood loss was 1200 mL. Current vitals: BP 105/68, HR 98, CVP 4 mmHg.

His Foley catheter was just flushed and is patent. Current IVF: D5 0.45% NaCl at 75 mL/hr.`,
      questions: [
        {
          q: "What is the most likely primary mechanism of this patient's oliguria?",
          choices: [
            "Pre-renal azotemia from inadequate volume resuscitation",
            "Obstructive uropathy from Foley catheter malfunction",
            "Acute interstitial nephritis from perioperative antibiotics",
            "Atheroembolic renal disease from aortic cross-clamping"
          ],
          answer: 0,
          explanation: "Hypoperfusion after blood loss is most likely. A patent Foley reduces concern for a catheter problem. A low CVP alone does not prove fluid responsiveness; reassess hemodynamics, ongoing bleeding, and response to a cautious fluid challenge rather than relying on CVP or the maintenance rate."
        },
        {
          q: "You give a 500 mL LR bolus. Over the next 2 hours, urine output increases to 45 mL/hr. What does this response suggest?",
          choices: [
            "Established acute tubular necrosis with recovery phase",
            "Volume-responsive pre-renal AKI",
            "Post-renal obstruction that was relieved",
            "Contrast-induced nephropathy resolving"
          ],
          answer: 1,
          explanation: "The increase in urine output after fluid supports a volume-responsive hypoperfusion component. It does not prove the kidneys are structurally intact or rule out concurrent acute tubular injury; continue to follow perfusion, urine output, and creatinine."
        },
        {
          q: "If this patient's oliguria had persisted and Cr rose to 3.5 by post-op day 2 with muddy brown casts on urine microscopy, what would be the most likely diagnosis?",
          choices: [
            "Pre-renal azotemia",
            "Ischemic acute tubular necrosis (ATN)",
            "Acute glomerulonephritis",
            "Bilateral ureteral injury"
          ],
          answer: 1,
          explanation: "The trajectory and muddy brown granular casts strongly support ischemic acute tubular injury (often called ATN). It can coexist with ongoing hypoperfusion and is not necessarily irreversible. Maintain adequate perfusion and euvolemia and avoid additional nephrotoxins."
        },
        {
          q: "Which of the following is NOT an indication for emergent dialysis in this postoperative patient?",
          choices: [
            "Refractory hyperkalemia (K+ 6.8) with ECG changes",
            "Severe metabolic acidosis (pH 7.1) refractory to bicarbonate",
            "BUN of 80 mg/dL",
            "Pulmonary edema refractory to diuretics"
          ],
          answer: 2,
          explanation: "BUN of 80 alone is not an indication for emergency dialysis. Consider the clinical context, trends, and complications that dialysis can correct: refractory electrolyte or acid-base abnormalities, pulmonary edema, certain intoxications, or symptomatic uremia. Do not use a single BUN or creatinine threshold."
        }
      ]
    },
    {
      id: "w1c4",
      title: "Cirrhosis with Rising Creatinine",
      category: "Hepatorenal Syndrome",
      difficulty: "MS4 Applied",
      topics: ["Hepatorenal Syndrome", "AKI"],
      scenario: `A 62-year-old man with alcohol-related cirrhosis (Child-Pugh C, MELD 28) and refractory ascites is admitted with confusion and worsening abdominal distension. He underwent large-volume paracentesis (6L) two days ago without albumin replacement. His home medications include furosemide 40mg daily and spironolactone 100mg daily.

On exam, he is afebrile, BP 88/52, HR 104. He has jaundice, spider angiomata, tense ascites, and asterixis. There is no peripheral edema.

Labs: Cr 3.8 mg/dL (baseline 1.0 five days ago), BUN 48, Na 126 mEq/L, K 4.8 mEq/L. UA shows no protein, no blood, bland sediment. Urine Na 4 mEq/L. Renal ultrasound shows normal-sized kidneys without hydronephrosis.

A diagnostic paracentesis shows 380 PMNs/\u03bcL in the ascitic fluid.`,
      questions: [
        {
          q: "What is the most likely precipitant of this patient's AKI?",
          choices: [
            "Contrast-induced nephropathy",
            "Spontaneous bacterial peritonitis (SBP) and large-volume paracentesis without albumin",
            "Obstructive uropathy",
            "ATN from aminoglycoside exposure",
          ],
          answer: 1,
          explanation: "The ascitic PMN count of 380/µL exceeds the SBP threshold (≥250/µL). Treat infection and assess for shock promptly. A recent 6 L paracentesis without albumin also raises concern for circulatory dysfunction. Neither trigger alone proves HRS-AKI.",
        },
        {
          q: "After antibiotics and adequate resuscitation for suspected depletion, perfusion is stable without vasopressors. At 24 hours Cr remains 3.8 and urine output has not improved. No stronger primary AKI cause is found. What criteria have been met?",
          choices: [
            "KDIGO Stage 1 AKI only \u2014 too early to diagnose HRS",
            "ICA diagnostic criteria for HRS-AKI",
            "Acute tubular necrosis based on the urine Na",
            "Post-renal AKI requiring urologic intervention",
          ],
          answer: 1,
          explanation: "Cirrhosis with ascites, stage 3 AKI (Cr 1.0 to 3.8 in five days), no improvement within 24 hours after indicated resuscitation and no stronger primary explanation support HRS-AKI. The 2024 ICA-ADQI consensus does not require a 48-hour albumin trial. Low urine sodium is not diagnostic; tubular injury can coexist.",
        },
        {
          q: "He now has SpO₂ 97% on room air, no worsening respiratory symptoms, fluid overload or active ischemia, and no ACLF grade 3. Terlipressin is available. What is the preferred next step?",
          choices: [
            "Start norepinephrine drip for vasopressor support",
            "Initiate hemodialysis via tunneled catheter",
            "Start terlipressin with volume-adjusted albumin and continuous pulse oximetry",
            "Increase the IV albumin dose and wait another 48 hours",
          ],
          answer: 2,
          explanation: "CONFIRM reported verified HRS reversal in 32% versus 17% on placebo; this did not demonstrate a survival benefit. Follow the current terlipressin label: assess oxygenation before starting, monitor SpO₂ continuously, and discontinue for hypoxia or worsening respiratory symptoms. Ongoing coronary, peripheral, or mesenteric ischemia is a contraindication. Avoid use in ACLF grade 3 and note that patients with SCr >5 mg/dL are unlikely to benefit. Reassess volume daily and withhold albumin if overloaded; ICU norepinephrine is an alternative when terlipressin is unsuitable. Involve transplant hepatology early.",
        },
        {
          q: "The patient's MELD score is 28. Why is this relevant to HRS management?",
          choices: [
            "MELD determines which diuretic to use",
            "MELD incorporates creatinine and affects liver transplant priority \u2014 HRS-AKI is ultimately treated by transplant",
            "MELD determines the dose of terlipressin",
            "MELD is used to calculate the FENa",
          ],
          answer: 1,
          explanation: "MELD 3.0 estimates short-term mortality and contributes to US liver-allocation priority. Creatinine, bilirubin, INR, sodium, albumin, and the adult sex adjustment contribute to the score, with caps and interactions. HRS-AKI should prompt transplant-candidacy evaluation when appropriate; medical treatment can bridge to transplant, but the score does not by itself determine listing or terlipressin dosing.",
        },
      ],
    },
    {
      id: "w1c5",
      title: "Found Down with Dark Urine",
      category: "Rhabdomyolysis",
      difficulty: "MS4 Core",
      topics: ["Rhabdomyolysis", "AKI"],
      scenario: `A 34-year-old man is brought to the ED by EMS after being found unresponsive in his apartment. His roommate reports he went out drinking two nights ago and was not seen until now. There is no known trauma. He has no significant medical history and takes no medications. A toxicology screen is positive for alcohol and benzodiazepines.

On exam, he is drowsy but arousable. BP 100/60, HR 110, T 37.8\u00b0C. His right thigh and buttock are swollen and tender. His urine is dark brown.

Labs: CK 82,000 U/L, Cr 4.2 mg/dL (baseline unknown, assumed normal), BUN 52, K+ 6.4 mEq/L, Ca\u00b2+ 6.8 mg/dL, Phosphorus 7.2 mg/dL, pH 7.28, HCO\u2083 16 mEq/L. UA: Heme 3+, RBCs 0-1/HPF. ECG shows peaked T waves.`,
      questions: [
        {
          q: "What does the urine dipstick result (heme 3+ with <3 RBCs/HPF) indicate?",
          choices: [
            "Glomerulonephritis with RBC casts",
            "Myoglobinuria from rhabdomyolysis",
            "Hemoglobinuria from hemolytic anemia",
            "False positive from UTI",
          ],
          answer: 1,
          explanation: "A dipstick detects heme in red cells, free hemoglobin, or myoglobin. Few RBCs on microscopy suggest pigment rather than intact red cells; microscopy alone does not differentiate the two pigments. The CK of 82,000 and injured muscle support myoglobinuria.",
        },
        {
          q: "The K+ is 6.4 mEq/L with peaked T waves on ECG. What is the FIRST intervention?",
          choices: [
            "IV insulin + D50 to shift potassium intracellularly",
            "IV calcium gluconate for cardiac membrane stabilization",
            "Oral kayexalate to remove potassium",
            "IV normal saline at 500 mL/h to enhance renal K+ excretion",
          ],
          answer: 1,
          explanation: "Give IV calcium promptly for hyperkalemia with ECG changes, using the locally approved formulation and dose. Calcium stabilizes the myocardium without lowering potassium. Promptly start insulin/glucose with glucose monitoring and other indicated shifting measures; arrange definitive potassium removal, including urgent dialysis when indicated. Do not give calcium merely to correct asymptomatic hypocalcemia in rhabdomyolysis; ECG-toxic hyperkalemia is a separate indication.",
        },
        {
          q: "If he is making urine and is not volume overloaded, what is a commonly used goal during monitored crystalloid resuscitation?",
          choices: [
            "0.5 mL/kg/h (standard AKI target)",
            "1 mL/kg/h",
            "About 1–3 mL/kg/h, up to 300 mL/h, adjusted to clinical response",
            "Urine output doesn't matter \u2014 just replace the fluid deficit",
          ],
          answer: 2,
          explanation: "AAST consensus describes a goal of 1–3 mL/kg/h, up to 300 mL/h, rather than a single fixed target. Either LR or saline can be used. Adjust to perfusion, urine output, and volume status. Do not keep escalating fluids to chase the target in persistent anuria or overload; reassess for complications and usual indications for kidney replacement therapy. Routine bicarbonate or mannitol to prevent AKI is not recommended.",
        },
      ],
    }
  ],

  2: [
    // ─── Week 2: Electrolytes & Acid-Base ────────────────────────────
    {
      id: "w2c1",
      title: "Seizure After a New Prescription",
      category: "Electrolytes",
      topics: ["Hyponatremia", "Fluid Management"],
      difficulty: "MS4 Applied",
      scenario: `A 45-year-old woman with a history of depression presents with confusion, nausea, and a witnessed seizure. She was recently started on an SSRI (sertraline) three weeks ago. She reports increased water intake because she "heard staying hydrated is healthy."

Labs: Na+ 116 mEq/L, serum osmolality 242 mOsm/kg, urine osmolality 520 mOsm/kg, urine Na+ 48 mEq/L, K+ 3.6, Cr 0.7, glucose 95.

Physical exam: Appears euvolemic, no edema, JVP normal, mucous membranes moist.`,
      questions: [
        {
          q: "What is the most likely cause of this patient's hyponatremia?",
          choices: [
            "Primary polydipsia (psychogenic water intoxication)",
            "SIADH secondary to SSRI use",
            "Cerebral salt wasting",
            "Hypothyroidism"
          ],
          answer: 1,
          explanation: "True hypotonic hyponatremia with apparent euvolemia, inappropriately concentrated urine, elevated urine sodium, and recent sertraline makes SIADH most likely. Exclude adrenal insufficiency and other mimics before confirming the diagnosis. Excess water intake may contribute, but isolated primary polydipsia usually produces dilute urine."
        },
        {
          q: "Given that this patient is having seizures, what is the correct initial management?",
          choices: [
            "Fluid restriction to 1L/day and recheck sodium in 24 hours",
            "3% saline 100 mL IV over 10 minutes; reassess and repeat up to twice if needed",
            "Normal saline infusion at 150 mL/hr with serial sodium checks",
            "Tolvaptan 15 mg orally"
          ],
          answer: 1,
          explanation: "Severe neurologic symptoms (e.g., seizure), any duration: US protocol uses 3% saline 100 mL IV over 10 min. Reassess symptoms and Na after each dose; repeat up to twice as needed for an early 4–6 mEq/L rise. Do not normalize Na acutely. European guidance uses a different protocol (150 mL over 20 min); follow one local protocol. Do not use tolvaptan for urgent neurologic rescue."
        },
        {
          q: "For chronic or unknown-duration hyponatremia, which conservative 24-hour ceiling is used in this course to limit osmotic demyelination risk?",
          choices: [
            "4-6 mEq/L per 24 hours",
            "8 mEq/L in any 24 hours",
            "12-14 mEq/L per 24 hours",
            "No limit if the patient is symptomatic"
          ],
          answer: 1,
          explanation: "Aim for 4–6 mEq/L in 24 h, counting the early rise toward that total. Use 8 mEq/L in any 24 h as a conservative ceiling, not a target. Risk is especially high with Na ≤105, advanced liver disease, alcohol use disorder, malnutrition or hypokalemia. Monitor closely and address overcorrection urgently with expert guidance."
        },
        {
          q: "After initial stabilization, which long-term management strategy is most appropriate for this patient?",
          choices: [
            "Continue the SSRI and add a thiazide diuretic",
            "Stop or replace the suspected SSRI with the prescriber; individualize fluid restriction if SIADH persists",
            "Start demeclocycline prophylactically",
            "Initiate chronic tolvaptan therapy"
          ],
          answer: 1,
          explanation: "Coordinate cessation or replacement of the suspected SSRI with the treating prescriber. If SIADH persists, fluid restriction is a reasonable first-line adjunct and should be tailored and reassessed. Avoid thiazides. Tolvaptan is not urgent seizure rescue; the US hyponatremia label requires hospital initiation and limits treatment to 30 days."
        }
      ]
    },
    {
      id: "w2c2",
      title: "Weakness and Palpitations on CKD Meds",
      category: "Electrolytes",
      topics: ["Hyperkalemia"],
      difficulty: "MS4 Core",
      scenario: `A 72-year-old man with CKD stage 4 (eGFR 22), heart failure, and type 2 diabetes presents to the ED with generalized weakness and "heart fluttering." He ran out of his furosemide one week ago but continued taking lisinopril, spironolactone, and his potassium-containing salt substitute.

Labs: K+ 7.2 mEq/L, Cr 4.1 (baseline 3.5), Na+ 138, bicarb 16, glucose 145.
ECG shows wide QRS complexes, peaked T waves, and loss of P waves.`,
      questions: [
        {
          q: "What is the most critical first step in managing this patient?",
          choices: [
            "IV insulin (10 units) + D50W to shift potassium intracellularly",
            "IV calcium for cardiac membrane stabilization, per emergency protocol",
            "Kayexalate (sodium polystyrene sulfonate) 30g orally",
            "Emergent hemodialysis"
          ],
          answer: 1,
          explanation: "With ECG changes indicating myocardial toxicity (wide QRS, loss of P waves), IV calcium gluconate is the most critical first step. It stabilizes the cardiac membrane within 1-3 minutes, reducing the risk of fatal arrhythmia. It does NOT lower potassium — it only buys time. After calcium, potassium-lowering therapies (insulin/glucose, albuterol, diuretics, or dialysis) should be administered. The sequence is: stabilize → shift → remove."
        },
        {
          q: "Which combination of factors most likely precipitated this hyperkalemic emergency?",
          choices: [
            "CKD progression alone",
            "Discontinuation of furosemide + continued RAAS blockade (lisinopril/spironolactone) + exogenous potassium (salt substitute)",
            "Metabolic acidosis from diabetic ketoacidosis",
            "Rhabdomyolysis from immobilization"
          ],
          answer: 1,
          explanation: "Advanced CKD lowers renal potassium excretion; stopping the loop diuretic reduces kaliuresis, lisinopril plus spironolactone impair potassium excretion, and the potassium chloride salt substitute adds a potassium load. DKA is not supported by the vignette, but glucose alone cannot exclude euglycemic DKA."
        },
        {
          q: "After stabilization, which medication changes should be made?",
          choices: [
            "Restart furosemide; continue all other medications unchanged",
            "Stop the potassium salt substitute, hold spironolactone, and reassess lisinopril and loop diuretic based on volume and repeat labs",
            "Discontinue all medications and start hemodialysis",
            "Add patiromer and continue current regimen"
          ],
          answer: 1,
          explanation: "Remove the potassium chloride salt substitute and hold spironolactone in this severe episode. Reassess the need and dose of the loop diuretic based on volume status; reassess ACE inhibitor therapy after potassium and kidney function stabilize. Balance ongoing cardiac and kidney benefits against recurrent risk, and plan close potassium monitoring if agents are resumed."
        }
      ]
    },
    {
      id: "w2c3",
      title: "Unresponsive with Abnormal Labs",
      category: "Acid-Base",
      topics: ["Acid-Base"],
      difficulty: "MS4 Challenge",
      scenario: `A 58-year-old man with a history of alcoholism is brought in by EMS after being found unresponsive. He smells strongly of alcohol and has evidence of vomiting.

ABG: pH 7.22, pCO2 23, pO2 92, HCO3 9 mEq/L
Labs: Na+ 140, K+ 3.2, Cl- 102, glucose 95, BUN 32, Cr 1.8, albumin 2.5
Serum osmolality (measured) 320, calculated osmolality 297
Lactate 4.5, ethanol level 150 mg/dL
Urine ketones: positive`,
      questions: [
        {
          q: "What is the anion gap in this patient?",
          choices: [
            "29 (uncorrected); ~33 (albumin-corrected)",
            "29 (uncorrected); 35 (albumin-corrected)",
            "35 (uncorrected); 38 (albumin-corrected)",
            "21 (uncorrected); 25 (albumin-corrected)"
          ],
          answer: 0,
          explanation: "AG = Na - (Cl + HCO3) = 140 - (102 + 9) = 29. Albumin correction: for every 1 g/dL albumin below 4, add 2.5 to the AG. Albumin is 2.5 (1.5 below normal), so corrected AG = 29 + (1.5 × 2.5) = 29 + 3.75 = 32.75 ≈ 33. Always correct for albumin — hypoalbuminemia is common in hospitalized patients and can mask a significant anion gap."
        },
        {
          q: "Calculate the delta-delta ratio. What does it tell you about this patient's acid-base status?",
          choices: [
            "About 1.4 with albumin correction — consistent with predominant high-anion-gap metabolic acidosis",
            "Delta-delta > 2.0 — concurrent metabolic alkalosis",
            "Delta-delta < 1.0 — concurrent non-anion gap metabolic acidosis (NAGMA)",
            "Cannot be calculated without baseline bicarbonate"
          ],
          answer: 0,
          explanation: "Using a reference anion gap of 12, ΔAG = 32.75 − 12 = 20.75. ΔHCO₃ = 24 − 9 = 15. The delta ratio is about 1.4, consistent with predominant high-gap acidosis but not proof of a single disorder. Vomiting may add metabolic alkalosis; at a fixed ΔAG a higher bicarbonate reduces the denominator and raises the ratio. Follow the clinical context and local reference range."
        },
        {
          q: "What is the osmolal gap, and what does it suggest?",
          choices: [
            "23 mOsm/kg — before accounting for ethanol; not sufficient to exclude toxic alcohol exposure",
            "23 mOsm/kg — suggests a toxic alcohol (methanol/ethylene glycol) in addition to ethanol",
            "10 mOsm/kg — normal",
            "5 mOsm/kg — rules out toxic alcohol ingestion"
          ],
          answer: 0,
          explanation: "The unadjusted osmolal gap is 320 − 297 = 23 mOsm/kg. With ethanol 150 mg/dL and a divisor of 4.6 for this calculation, ethanol contributes about 33 mOsm/kg, leaving an ethanol-adjusted gap near −10. A small or negative adjusted gap does not exclude methanol or ethylene glycol, particularly after the parent alcohol is metabolized. Do not rely on the gap alone when clinical suspicion remains; seek urgent toxicology guidance."
        },
        {
          q: "What are the most likely causes of this patient's anion gap metabolic acidosis?",
          choices: [
            "Diabetic ketoacidosis",
            "Methanol ingestion",
            "Alcoholic ketoacidosis + lactic acidosis",
            "Renal tubular acidosis"
          ],
          answer: 2,
          explanation: "Alcoholic ketoacidosis plus elevated lactate is most likely among these choices, but positive urine ketones are not specific and can underestimate β-hydroxybutyrate. Check serum β-hydroxybutyrate and evaluate severe altered consciousness and other causes, including toxic ingestion if the history or course is concerning. Do not exclude euglycemic DKA solely from a normal glucose. Confirmed alcoholic ketoacidosis is generally treated with thiamine, dextrose-containing fluids and electrolyte replacement; DKA requires insulin."
        }
      ]
    },
    {
      id: "w2c4",
      title: "Rising Creatinine During HF Diuresis",
      category: "Cardiorenal Syndrome",
      difficulty: "MS4 Applied",
      topics: ["Cardiorenal Syndrome", "Fluid Management", "Diuretics"],
      scenario: `A 71-year-old woman with HFrEF (EF 20%), type 2 diabetes, and CKD stage 3b (baseline eGFR 38, Cr 1.5) is admitted with 3 weeks of progressive dyspnea, orthopnea, and leg swelling. She has gained 8 kg above her dry weight. Her home medications include lisinopril 20mg, carvedilol 25mg BID, and furosemide 40mg PO daily.

On exam: BP 132/78, HR 88. JVP is elevated to 14 cm H\u2082O. Bilateral crackles at the lung bases. 3+ pitting edema to the thighs. Weight 86 kg (dry weight 78 kg).

She is started on IV furosemide 80mg BID. By day 3, she has lost 4 kg with good urine output (~2.5 L/day). However, her Cr has risen from 1.5 to 2.1 mg/dL. NT-proBNP has decreased from 12,000 to 6,500 pg/mL. Her hematocrit has risen from 32% to 37%.

The primary team pages nephrology because they are concerned about "acute kidney injury" and want to decrease the furosemide.`,
      questions: [
        {
          q: "How should you interpret this patient's rising creatinine?",
          choices: [
            "This is acute kidney injury from over-diuresis \u2014 decrease furosemide immediately",
            "Effective decongestion may explain a hemodynamic rise; improving NT-proBNP and hemoconcentration support, but do not prove, that interpretation",
            "This requires urgent renal ultrasound to rule out obstruction",
            "This represents contrast-induced nephropathy from a recent CT scan",
          ],
          answer: 1,
          explanation: "Weight loss, lower NT-proBNP and hemoconcentration support a response to diuresis. They cannot exclude kidney injury. Reassess perfusion, urine output, electrolytes, sediment, medications and residual congestion. If still congested and adequately perfused, continue monitored decongestion rather than stopping solely because Cr rose.",
        },
        {
          q: "The patient is still 4 kg above dry weight with JVP of 12 cm and 2+ edema. By day 5, urine output has dropped to 1L/day despite furosemide 80mg IV BID. Cr is now 2.4 mg/dL. Serum chloride is 88 mEq/L (low). What is the best next step?",
          choices: [
            "Stop all diuretics and give IV normal saline",
            "Optimize loop dosing and consider monitored thiazide-type add-on if the loop response remains inadequate",
            "Start ultrafiltration at 200 mL/h",
            "Discontinue lisinopril to improve renal perfusion",
          ],
          answer: 1,
          explanation: "The patient remains congested despite IV loop therapy. Reassess perfusion, electrolytes, urine response, and kidney function; optimize the loop dose or add a thiazide-type diuretic with close monitoring. Low chloride alone does not diagnose alkalosis. CLOROTIC tested hydrochlorothiazide, not a fixed-dose or timed metolazone regimen. CARRESS-HF favored stepped pharmacologic therapy over routine ultrafiltration.",
        },
        {
          q: "What is the most important hemodynamic driver of kidney dysfunction in this patient?",
          choices: [
            "Low cardiac output causing decreased renal blood flow",
            "Elevated central venous pressure causing increased renal venous pressure",
            "Atherosclerotic renal artery stenosis",
            "NSAID-induced afferent arteriolar vasoconstriction",
          ],
          answer: 1,
          explanation: "Elevated JVP and edema support venous congestion. In advanced decompensated HF, higher CVP correlated with worsening kidney function (Mullens et al., JACC 2009). High renal venous pressure reduces the filtration gradient. Low output and other AKI drivers can coexist; reassess perfusion.",
        },
      ],
    }
  ],

  3: [
    // ─── Week 3: Glomerular Disease & CKD ────────────────────────────
    {
      id: "w3c1",
      title: "Edema and Foamy Urine",
      category: "Glomerular Disease",
      topics: ["Nephrotic Syndrome", "Proteinuria", "Kidney Biopsy", "APOL1-Associated Kidney Disease"],
      difficulty: "MS4 Applied",
      scenario: `A 52-year-old man with type 2 diabetes for 17 years (A1c 9.2%) and diabetic retinopathy presents with progressive bilateral lower extremity edema over 6 weeks and "foamy urine." His urine albumin/creatinine ratio rose gradually to 220 mg/g over the previous 3 years.

Labs: Cr 1.3, albumin 2.1, total cholesterol 340, urine protein/creatinine ratio 8.5 g/g.
Urinalysis: 3+ protein, no blood, no casts. Complement levels (C3, C4) are normal.

Renal ultrasound shows bilateral 12 cm kidneys with increased cortical echogenicity. No hydronephrosis.`,
      questions: [
        {
          q: "This patient's presentation is most consistent with which clinical syndrome?",
          choices: [
            "Nephritic syndrome",
            "Nephrotic syndrome",
            "Rapidly progressive glomerulonephritis (RPGN)",
            "Chronic tubulointerstitial nephritis"
          ],
          answer: 1,
          explanation: "The classic nephrotic syndrome features are: (1) Heavy proteinuria (>3.5 g/day; this patient has 8.5 g/g), (2) Hypoalbuminemia (albumin 2.1), (3) Edema, (4) Hyperlipidemia (cholesterol 340). The absence of hematuria and RBC casts argues against nephritic syndrome or RPGN. Nephrotic syndrome reflects podocyte (glomerular visceral epithelial cell) injury, allowing massive protein leak."
        },
        {
          q: "Given his history, what is the most likely underlying cause of his nephrotic syndrome?",
          choices: [
            "Minimal change disease",
            "Diabetic nephropathy",
            "Membranous nephropathy",
            "Focal segmental glomerulosclerosis (FSGS)"
          ],
          answer: 1,
          explanation: "Longstanding type 2 diabetes with retinopathy and a prior gradual rise in albuminuria supports diabetic kidney disease. The relatively abrupt development of nephrotic syndrome now warrants evaluation for a superimposed glomerular process. Diabetic retinopathy and cortical echogenicity do not establish the cause."
        },
        {
          q: "Which feature most strongly warrants evaluation for a superimposed glomerular disorder and consideration of biopsy?",
          choices: [
            "An elevated A1c alone",
            "Abrupt increase from moderately elevated albuminuria to nephrotic syndrome",
            "Normal-sized kidneys",
            "A history of diabetic retinopathy"
          ],
          answer: 1,
          explanation: "A sudden substantial increase in proteinuria, active sediment, or a rapid unexplained fall in GFR is a red flag even with diabetic retinopathy. Absence of retinopathy is more informative in type 1 diabetes and is not by itself evidence that a patient with type 2 diabetes needs biopsy."
        },
        {
          q: "What pharmacotherapy is the cornerstone of managing proteinuria in diabetic kidney disease?",
          choices: [
            "Loop diuretics for edema",
            "ACE inhibitor or ARB at maximally tolerated dose",
            "High-dose corticosteroids",
            "Cyclophosphamide"
          ],
          answer: 1,
          explanation: "Use a maximally tolerated ACE inhibitor or ARB in diabetes with hypertension and albuminuria, not both. Check blood pressure, creatinine and potassium after starting or increasing the dose. SGLT2 inhibitors and, when eligibility and monitoring allow, finerenone or a GLP-1 receptor agonist can add benefit; a fixed sequence is not required in every patient."
        }
      ]
    },
    {
      id: "w3c2",
      title: "Rapidly Rising Cr with Hemoptysis",
      category: "Glomerular Disease",
      topics: ["Glomerulonephritis", "Kidney Biopsy"],
      difficulty: "MS4 Challenge",
      scenario: `A 65-year-old woman presents with 3 weeks of fatigue, myalgias, and dark ("cola-colored") urine. She also reports a 2-week history of worsening cough with occasional hemoptysis.

Labs: Cr 4.8 (was 0.9 three months ago), BUN 68, albumin 3.5, Hgb 9.2. Urinalysis: 3+ blood, 2+ protein, numerous dysmorphic RBCs and RBC casts. C3/C4 normal.

CXR shows bilateral pulmonary infiltrates. Anti-MPO (p-ANCA) is strongly positive. Anti-GBM negative.`,
      questions: [
        {
          q: "What is the most likely diagnosis?",
          choices: [
            "IgA vasculitis (formerly Henoch-Schönlein purpura) nephritis",
            "Anti-GBM (Goodpasture's) disease",
            "ANCA-associated vasculitis (microscopic polyangiitis) with pulmonary-renal syndrome",
            "Lupus nephritis (Class IV)"
          ],
          answer: 2,
          explanation: "The combination of rapidly progressive GN (Cr 0.9 → 4.8 in 3 months with RBC casts), hemoptysis (pulmonary-renal syndrome), and strongly positive p-ANCA (anti-MPO) is classic for ANCA-associated vasculitis, specifically microscopic polyangiitis (MPA). GPA (granulomatosis with polyangiitis) is associated with c-ANCA (anti-PR3). Negative anti-GBM serology makes anti-GBM disease less likely but does not exclude it. Normal complements argue against lupus."
        },
        {
          q: "What does the finding of RBC casts on urinalysis indicate?",
          choices: [
            "Urinary tract infection",
            "Glomerulonephritis (active glomerular inflammation)",
            "Renal vein thrombosis",
            "Rhabdomyolysis"
          ],
          answer: 1,
          explanation: "RBC casts strongly support glomerular bleeding in this clinical setting: red cells are incorporated into a protein matrix within renal tubules. Acanthocytes provide additional support. Normal-shaped RBCs alone do not reliably localize bleeding to the lower tract."
        },
        {
          q: "What is the appropriate initial treatment for this patient?",
          choices: [
            "High-dose corticosteroids alone",
            "Glucocorticoids plus rituximab or cyclophosphamide; discuss plasma exchange based on severity",
            "Mycophenolate mofetil monotherapy",
            "Supportive care and monitoring, as ANCA vasculitis is self-limited"
          ],
          answer: 1,
          explanation: "Organ-threatening ANCA vasculitis warrants urgent induction. KDIGO notes limited evidence for rituximab alone when SCr exceeds 4 mg/dL; choose induction with the treating specialists. IV glucocorticoid pulses are used in some severe cases, and PEXIVAS supports a reduced-dose oral taper. PEXIVAS did not show an overall death or ESKD benefit from routine plasma exchange. KDIGO advises considering it for SCr >3.4 mg/dL, dialysis, rapidly increasing SCr, or hypoxemic diffuse alveolar hemorrhage, and adding it in ANCA/anti-GBM overlap."
        },
        {
          q: "The renal biopsy shows crescentic glomerulonephritis with pauci-immune (no or scant immunoglobulin/complement) staining on immunofluorescence. This pattern is most consistent with:",
          choices: [
            "Lupus nephritis (full house pattern)",
            "IgA nephropathy (mesangial IgA deposits)",
            "ANCA-associated glomerulonephritis",
            "Membranous nephropathy (subepithelial deposits)"
          ],
          answer: 2,
          explanation: "Pauci-immune crescentic GN (no or scant Ig/complement on IF) is the hallmark biopsy pattern of ANCA-associated vasculitis. In contrast: lupus nephritis shows 'full house' IF staining (IgG, IgA, IgM, C3, C1q); IgA nephropathy shows dominant mesangial IgA; membranous shows granular IgG and C3 along capillary walls; anti-GBM disease shows linear IgG along the GBM. The crescents indicate severe glomerular injury with cellular proliferation in Bowman's space."
        }
      ]
    },
    {
      id: "w3c3",
      title: "Stable CKD Clinic Follow-Up",
      category: "CKD",
      topics: ["CKD", "Hypertension", "Proteinuria"],
      difficulty: "MS4 Applied",
      scenario: `A 60-year-old man with type 2 diabetes, hypertension, and CKD stage 3b (eGFR 38 mL/min, UACR 650 mg/g) is seen in nephrology clinic. He is on metformin 500 mg BID, losartan 100 mg daily, and amlodipine 5 mg daily. BP today: 138/82. A1c: 7.4%.

His renal function has been stable over the past year. He asks about "new kidney-protecting medications" he read about online.`,
      questions: [
        {
          q: "Based on current guidelines, which additional medication should be started for kidney protection?",
          choices: [
            "A second ARB (double RAAS blockade)",
            "An SGLT2 inhibitor (e.g., dapagliflozin or empagliflozin)",
            "A non-dihydropyridine calcium channel blocker (diltiazem)",
            "Allopurinol for uric acid reduction"
          ],
          answer: 1,
          explanation: "KDIGO recommends an SGLT2 inhibitor for people with type 2 diabetes, CKD and eGFR ≥20. A separate CKD recommendation covers adults with eGFR ≥20 and UACR ≥200 mg/g, or heart failure irrespective of albuminuria. DAPA-CKD enrolled patients with eGFR 25–75 and UACR 200–5,000 mg/g and reduced its primary kidney/CV composite by 39%. Do not combine two RAAS blockers."
        },
        {
          q: "When starting an SGLT2 inhibitor, a small initial eGFR dip can occur. What is the mechanism?",
          choices: [
            "Direct tubular toxicity",
            "Acute interstitial nephritis",
            "Reduced intraglomerular pressure through altered tubuloglomerular feedback",
            "Dehydration from osmotic diuresis"
          ],
          answer: 2,
          explanation: "SGLT2 inhibition increases distal sodium delivery and alters tubuloglomerular feedback, which can lower intraglomerular pressure. Afferent vasoconstriction is a classic teaching mechanism, not a uniform response in all populations. The early dip does not by itself prove benefit or exclude kidney injury."
        },
        {
          q: "What other interventions should be optimized for this patient's CKD management? (Select the best answer)",
          choices: [
            "Apply a standardized-office SBP <120 target automatically to every clinic reading",
            "Consider finerenone if potassium is normal and persistent albuminuria is confirmed",
            "Restrict dietary protein to 0.6 g/kg/day",
            "Start erythropoietin-stimulating agent prophylactically"
          ],
          answer: 1,
          explanation: "FIDELIO-DKD reduced the kidney composite, and FIGARO-DKD reduced the CV composite. Finerenone: consider in T2D with persistent albuminuria despite maximally tolerated ACEi/ARB and normal potassium. US CKD label: initiation not recommended at eGFR <25; do not start if K⁺ >5.0 mEq/L. Recheck K⁺ at 4 weeks after starting or adjusting and periodically. A standardized office BP target is not directly transferable to routine readings. Do not start an ESA prophylactically."
        }
      ]
    },
    {
      id: "w3c4",
      title: "Progressive Proteinuria in Diabetes",
      category: "Diabetic Kidney Disease",
      difficulty: "MS4 Applied",
      topics: ["Diabetic Kidney Disease", "SGLT2 Inhibitors", "CKD"],
      scenario: `A 55-year-old woman with type 2 diabetes for 18 years, hypertension, and obesity (BMI 34) is referred to nephrology clinic for progressive CKD. She has known diabetic retinopathy (laser-treated 3 years ago).

Her labs over the past 2 years:
- 2 years ago: eGFR 62, UACR 180 mg/g
- 1 year ago: eGFR 52, UACR 350 mg/g
- Today: eGFR 42, UACR 520 mg/g

Current medications: Metformin 1000mg BID, lisinopril 40mg daily (max dose), amlodipine 10mg, atorvastatin 40mg, insulin glargine 30 units at bedtime. HbA1c 7.4%. BP today 128/76. UA is bland with no hematuria.

She has not been started on an SGLT2 inhibitor, finerenone, or GLP-1 RA.`,
      questions: [
        {
          q: "Is this patient's kidney disease consistent with diabetic kidney disease (DKD)?",
          choices: [
            "No \u2014 DKD doesn't cause proteinuria this severe",
            "Yes \u2014 longstanding diabetes, progressive albuminuria, retinopathy, and bland sediment are classic for DKD",
            "No \u2014 the eGFR decline is too rapid for DKD",
            "Cannot determine without a kidney biopsy",
          ],
          answer: 1,
          explanation: "Longstanding diabetes, progressive albuminuria, retinopathy and bland urine support DKD. However, eGFR fell from 62 to 42 over two years: investigate the rapid decline, medication effects and superimposed disease. Consider biopsy if the course remains unexplained.",
        },
        {
          q: "Which option has a strong KDIGO recommendation for T2D with CKD at her eGFR of 42 and does not require a potassium threshold for initiation?",
          choices: [
            "Finerenone",
            "An SGLT2 inhibitor (dapagliflozin or empagliflozin)",
            "Hydrochlorothiazide for additional BP control",
            "Cyclophosphamide for immunosuppression of the proteinuria",
          ],
          answer: 1,
          explanation: "An SGLT2 inhibitor is strongly recommended here; EMPA-KIDNEY enrolled patients down to eGFR 20. Finerenone eligibility also depends on potassium. For someone already on metformin at eGFR 42, ADA/KDIGO recommends reducing the dose to 1,000 mg/day; distinguish this from FDA restrictions on initiation.",
        },
        {
          q: "Two weeks after starting empagliflozin, her eGFR drops from 42 to 38. She feels fine. Her K+ is 4.6 and BP is 120/72. What do you tell the patient?",
          choices: [
            "\"We need to stop this medication \u2014 your kidney function is getting worse\"",
            "A small drop can happen when this medicine lowers pressure inside the kidney filters. With how you feel and today’s labs, we can usually keep going and monitor.",
            "\"We need to add IV fluids to prevent further damage\"",
            "\"You should increase your salt intake to compensate\"",
          ],
          answer: 1,
          explanation: "The fall from 42 to 38 is about 10% in a clinically stable patient. A small early eGFR dip can be hemodynamic and usually does not require withdrawal. Assess volume status, symptoms and other causes if the decline is large or progressive.",
        },
        {
          q: "Which additional kidney-protective therapies could be considered based on her albuminuria, potassium, eGFR, and other clinical priorities?",
          choices: [
            "Cyclophosphamide and rituximab",
            "Finerenone (nonsteroidal MRA) and semaglutide (GLP-1 receptor agonist)",
            "Spironolactone and hydrochlorothiazide",
            "IV iron and erythropoietin",
          ],
          answer: 1,
          explanation: "Consider finerenone for persistent albuminuria with normal potassium and semaglutide for additional kidney, metabolic and cardiovascular benefit. FIDELIO-DKD reduced the kidney composite by 18%; FLOW reduced its kidney/CV death composite by 24%. These separate relative effects cannot be added together. Check baseline K⁺ and eGFR before finerenone and repeat K⁺ at 4 weeks.",
        },
      ],
    }
  ],

  4: [
    // ─── Week 4: Dialysis, Transplant & Stones ──────────────────────
    {
      id: "w4c1",
      title: "Advanced CKD with New Symptoms",
      category: "Dialysis",
      topics: ["Dialysis", "Dialysis Access", "CKD", "Anemia of CKD", "CKD-MBD"],
      difficulty: "MS4 Applied",
      scenario: `A 58-year-old man with CKD stage 5 from diabetic nephropathy (eGFR 8 mL/min) is seen in pre-dialysis clinic. He reports progressive fatigue, poor appetite, morning nausea, difficulty concentrating, and a "metallic taste" in his mouth for the past month. He has lost 5 kg.

Labs: Cr 8.2, BUN 98, K+ 5.6, bicarb 14, Hgb 8.5, albumin 3.0, phosphorus 7.2.
Exam: BP 158/92, bilateral 2+ pitting edema. AV fistula was placed 3 months ago and has a palpable thrill.`,
      questions: [
        {
          q: "This patient's symptoms (nausea, dysgeusia, poor concentration, anorexia) are best described as:",
          choices: [
            "Diabetic gastroparesis",
            "Uremic syndrome",
            "Depression",
            "Medication side effects"
          ],
          answer: 1,
          explanation: "The symptoms and unintentional weight loss in advanced kidney failure make uremic syndrome likely. Symptoms attributable to kidney failure, refractory laboratory abnormalities, uncontrolled volume or blood pressure, and worsening nutrition can support starting dialysis; a single eGFR or BUN does not make the decision."
        },
        {
          q: "What is the most appropriate recommendation for this patient?",
          choices: [
            "Continue monitoring; dialysis should not start until eGFR < 5 mL/min",
            "Discuss and arrange dialysis promptly for symptomatic kidney failure; assess whether the fistula is ready to use",
            "Start a trial of erythropoietin and recheck in 3 months",
            "Begin urgent evaluation for pre-emptive kidney transplant"
          ],
          answer: 1,
          explanation: "The combination of worsening symptoms, weight loss, and lab/volume abnormalities supports prompt dialysis planning. A palpable thrill indicates flow but does not establish safe cannulation; confirm access usability before use. IDEAL found no survival benefit for planned early versus delayed initiation, and KDIGO recommends a composite clinical assessment rather than a single eGFR threshold."
        },
        {
          q: "The patient asks about peritoneal dialysis (PD) vs. hemodialysis (HD). Which statement is accurate?",
          choices: [
            "PD has better survival than HD for all patients",
            "HD requires a surgical access; PD uses a temporary catheter placed at bedside",
            "PD is a home option that can offer flexibility and requires appropriate access, training, and support",
            "PD is contraindicated in diabetic patients due to glucose absorption"
          ],
          answer: 2,
          explanation: "PD can be performed with ambulatory exchanges or overnight with a cycler. It typically uses a tunneled catheter and is possible in diabetes; account for dialysate glucose. Discuss patient priorities, support including assisted PD when available, anatomy and clinical needs. Available evidence does not establish a universally superior modality."
        },
        {
          q: "Which of the following is NOT an absolute indication for emergent dialysis?",
          choices: [
            "Uremic pericarditis",
            "Refractory hyperkalemia with ECG changes",
            "Severe metabolic acidosis (pH < 7.1) refractory to bicarbonate",
            "eGFR < 10 mL/min without symptoms"
          ],
          answer: 3,
          explanation: "Low eGFR alone without symptoms or other complications is not an indication for emergency dialysis. IDEAL compared planned starts at estimated clearance 10–14 versus 5–7 mL/min/1.73 m² (Cockcroft–Gault); early assignment did not improve survival, and many assigned to late start began earlier when indicated. Treat refractory complications and clinically significant uremic symptoms, not the eGFR alone."
        }
      ]
    },
    {
      id: "w4c2",
      title: "Transplant Patient with Rising Cr",
      category: "Transplant",
      topics: ["Transplant", "Kidney Biopsy"],
      difficulty: "MS4 Challenge",
      scenario: `A 45-year-old woman who received a deceased-donor kidney transplant 8 months ago presents with rising creatinine. Her baseline post-transplant Cr was 1.2, and today it is 2.1. She is on tacrolimus, mycophenolate, and prednisone.

She admits to missing several doses of her immunosuppression medications over the past 2 weeks due to financial difficulties. She has no fever, no urinary symptoms, and no recent infections.

Tacrolimus trough level: 3.2 ng/mL (goal: 6-10). Urinalysis: trace protein, no blood, no WBCs. Renal transplant ultrasound: normal perfusion, no hydronephrosis.`,
      questions: [
        {
          q: "What is the most likely diagnosis?",
          choices: [
            "BK polyomavirus nephropathy",
            "Acute rejection; biopsy is needed to determine the subtype",
            "Calcineurin inhibitor nephrotoxicity",
            "Recurrent primary disease"
          ],
          answer: 1,
          explanation: "An underexposure history and low tacrolimus trough make acute rejection concerning, but they do not identify the subtype or exclude BK, CNI effects, and other reversible causes. Check plasma BK PCR and evaluate for other explanations alongside prompt allograft biopsy. Address medication affordability and access with the transplant team."
        },
        {
          q: "What is the gold standard for diagnosing transplant rejection?",
          choices: [
            "Donor-specific antibody (DSA) panel",
            "Renal transplant biopsy with Banff classification",
            "Tacrolimus trough level trending",
            "Renal transplant ultrasound with Doppler"
          ],
          answer: 1,
          explanation: "Allograft biopsy with Banff classification is central to diagnosis. Evaluate inflammation, tubulitis and arteritis for TCMR. For antibody-mediated rejection, integrate tissue injury, evidence of antibody-endothelial interaction and donor-specific antibody testing. C4d may be negative; donor-specific antibodies alone do not diagnose rejection. Consider mimics such as BK nephropathy."
        },
        {
          q: "The biopsy confirms Banff grade IB acute TCMR (interstitial inflammation in >25% of nonscarred cortex with severe tubulitis). What is the first-line treatment?",
          choices: [
            "Increase tacrolimus dose and observe",
            "Pulse IV glucocorticoids under the transplant team’s protocol",
            "Plasmapheresis and IVIG",
            "Graft nephrectomy and return to dialysis"
          ],
          answer: 1,
          explanation: "Acute Banff IB TCMR is generally treated first with pulse glucocorticoids. Optimize maintenance immunosuppression and address medication access. Steroid-resistant or recurrent rejection can require T-cell-depleting therapy under the transplant team. Isolated TCMR differs from antibody-mediated rejection, for which a different regimen may be appropriate."
        }
      ]
    },
    {
      id: "w4c3",
      title: "Recurrent Kidney Stones",
      category: "Kidney Stones",
      topics: ["Kidney Stones"],
      difficulty: "MS4 Core",
      scenario: `A 38-year-old man presents to the ED with acute-onset left flank pain radiating to the groin, with nausea and hematuria. He has had two prior episodes of kidney stones in the past 5 years, but never had a metabolic workup.

CT abdomen (non-contrast) shows a 6 mm stone at the left ureterovesical junction (UVJ) with mild left hydronephrosis. No evidence of infection.

Vitals: BP 142/88 (likely pain), HR 92, temp 37.0°C. Labs: Cr 1.0, Ca2+ 10.8 (slightly elevated), phosphorus 2.4, intact PTH 78 (elevated), uric acid 8.2.`,
      questions: [
        {
          q: "What is the most appropriate initial management for this patient's acute stone episode?",
          choices: [
            "Emergent ureteroscopy for stone extraction",
            "NSAIDs (ketorolac) for pain, antiemetics/normal hydration, and alpha-blocker (tamsulosin) for medical expulsive therapy",
            "Extracorporeal shock wave lithotripsy (ESWL)",
            "Nephrostomy tube placement"
          ],
          answer: 1,
          explanation: "For a 6 mm ureteral stone at the UVJ without signs of infection, observation with analgesia and optional medical expulsive therapy is reasonable if pain is controlled, kidney function is stable and follow-up is arranged. Infected obstruction instead requires urgent drainage and antibiotics. This includes: (1) NSAIDs (ketorolac) if kidney function and bleeding/GI risk allow — more effective than opioids for renal colic and reduce ureteral smooth muscle spasm, (2) antiemetics and normal hydration/euvolemia, not forced IV fluids, and (3) tamsulosin — improves spontaneous passage rates, especially for distal ureteral stones 5-10 mm. Stones <5 mm pass spontaneously most of the time; 5-10 mm stones pass less reliably."
        },
        {
          q: "The elevated calcium (10.8) and PTH (78) suggest which underlying diagnosis?",
          choices: [
            "Sarcoidosis",
            "Primary hyperparathyroidism",
            "Malignancy-associated hypercalcemia",
            "Milk-alkali syndrome"
          ],
          answer: 1,
          explanation: "Hypercalcemia with nonsuppressed PTH suggests primary hyperparathyroidism. Confirm repeat concurrent albumin-adjusted calcium (or ionized calcium if needed) and PTH; consider mimics including familial hypocalciuric hypercalcemia before surgery. Recurrent calcium stones are a recognized complication."
        },
        {
          q: "A 24-hour urine collection shows: calcium 380 mg/day (elevated), oxalate 28 mg/day (normal), citrate 220 mg/day (low), uric acid 850 mg/day (elevated), volume 1.2 L/day (low). What dietary and pharmacologic interventions would you recommend?",
          choices: [
            "Low-calcium diet and vitamin C supplementation",
            "Refer for parathyroid surgery evaluation, increase urine volume to at least 2.5 L/day if safe, and consider potassium citrate for hypocitraturia",
            "Allopurinol only",
            "Low-sodium diet and high-dose vitamin D"
          ],
          answer: 1,
          explanation: "If primary hyperparathyroidism is confirmed, nephrolithiasis and marked hypercalciuria support surgical evaluation. If safe, target at least 2.5 L urine/day, maintain normal dietary calcium, reduce sodium, and moderate excess animal protein. Consider potassium citrate for persistent hypocitraturia after evaluating potassium, kidney function, urine pH and stone characteristics. The classic allopurinol prevention trial was in hyperuricosuric, normocalciuric calcium oxalate stone formers; do not extrapolate automatically to concurrent marked hypercalciuria."
        }
      ]
    },
    {
      id: "w4c4",
      title: "PD Patient with Cloudy Effluent",
      category: "Peritoneal Dialysis",
      difficulty: "MS4 Core",
      topics: ["Peritoneal Dialysis", "Dialysis"],
      scenario: `A 48-year-old woman with ESRD from lupus nephritis has been on automated peritoneal dialysis (APD) for 2 years via a Tenckhoff catheter. She calls the PD clinic reporting that her effluent bags have been cloudy for the past 12 hours. She has mild diffuse abdominal pain and feels "achy." She denies fever, nausea, vomiting, or diarrhea. She reports no recent contamination events or breaks in sterile technique.

On exam in the ED: T 37.9\u00b0C, BP 128/78, HR 92. Abdomen is mildly tender diffusely without rebound or guarding. The PD catheter exit site is clean with no erythema, drainage, or tunnel tenderness.

After a 3-hour dwell she drains 2 L of cloudy effluent. Effluent studies: WBC 650/\u03bcL with 90% PMNs. Gram stain shows gram-positive cocci in clusters. Cultures are pending. Her labs: WBC 9.2, Cr 8.4 (her usual baseline on PD), K+ 4.8, Albumin 3.0.`,
      questions: [
        {
          q: "Does this patient meet the diagnostic criteria for PD peritonitis?",
          choices: [
            "No \u2014 she needs a CT scan first to confirm the diagnosis",
            "No \u2014 peritonitis requires fever >38.5\u00b0C to diagnose",
            "Yes \u2014 cloudy effluent with WBC >100/\u03bcL and >50% PMNs meets criteria",
            "Yes \u2014 but only if the gram stain is positive",
          ],
          answer: 2,
          explanation: "ISPD 2022: require ≥2 of 3: (1) abdominal pain or cloudy effluent, (2) effluent WBC >100/µL with >50% PMNs after a dwell ≥2 h, (3) positive effluent culture. In short APD dwells, >50% PMNs can be diagnostic evidence even with a lower WBC. Pain/cloudy fluid and the elevated neutrophilic effluent cell count satisfy two criteria here. Fever and a positive Gram stain are not required.",
        },
        {
          q: "Which initial regimen is appropriate for this stable patient while cultures are pending?",
          choices: [
            "IV vancomycin 1g + IV ceftriaxone 2g",
            "Prompt intraperitoneal empiric gram-positive and gram-negative coverage based on local susceptibility",
            "Oral amoxicillin-clavulanate 875mg BID for 14 days",
            "IP fluconazole empirically to cover fungal peritonitis",
          ],
          answer: 1,
          explanation: "After obtaining effluent specimens, start empiric gram-positive and gram-negative coverage promptly. For this stable patient, IP vancomycin plus gentamicin is one option, guided by local susceptibility and prior cultures. IP antibiotics are preferred. If there is systemic sepsis or IP delivery would delay treatment, start systemic antibiotics promptly and coordinate IP treatment with the PD team. Narrow therapy when cultures return.",
        },
        {
          q: "After 5 days of appropriate IP antibiotics, the effluent remains cloudy and cultures now grow Candida albicans. What is the next step?",
          choices: [
            "Add IP amphotericin B and continue current antibiotics",
            "Switch to IP fluconazole and continue for 21 days",
            "Remove the PD catheter, start systemic antifungals, and transition to hemodialysis",
            "Increase the dwell volume and frequency to improve drug delivery",
          ],
          answer: 2,
          explanation: "Once fungi are identified, remove the PD catheter promptly and start appropriate antifungal therapy guided by organism, susceptibility, and clinical status. Continue antifungals for at least 2 weeks after catheter removal, with temporary transition to HD as needed. Possible PD reinsertion is a separate decision after infection has resolved; a two-week antifungal minimum is not automatic clearance for reinsertion.",
        },
      ],
    }
  ]
};
