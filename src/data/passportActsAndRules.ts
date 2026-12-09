export type ActRuleLanguage = "english" | "hindi";

export interface ActRuleSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface ActRuleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ActRuleLocalizedContent {
  title: string;
  subtitle: string;
  citation: string;
  overview: string;
  noteBanner?: string;
  sections: ActRuleSection[];
  tables?: ActRuleTable[];
}

export interface PassportActRuleDoc {
  slug: string;
  cardTitle: string;
  cardDate?: string;
  gazetteRef: string;
  hasSeparateHindiSource: boolean;
  english: ActRuleLocalizedContent;
  hindi: ActRuleLocalizedContent;
}

export const PASSPORT_ACTS_AND_RULES: PassportActRuleDoc[] = [
  {
    slug: "passport-act-1967",
    cardTitle: "Passport Act 1967",
    cardDate: "Last updated on 28/08/2020",
    gazetteRef: "Act No. 15 of 1967 (24th June, 1967)",
    hasSeparateHindiSource: true,
    english: {
      title: "The Passports Act, 1967 (Act No. 15 of 1967)",
      subtitle: "Last updated on 28/08/2020 — Statutory Framework Governing Indian Passports",
      citation: "Act No. 15 of 1967 · Enacted 24th June, 1967",
      overview:
        "An Act to provide for the issue of passports and travel documents, to regulate the departure from India of citizens of India and other persons, and for matters incidental or ancillary thereto.",
      sections: [
        {
          heading: "Sections 1–2: Short Title, Extent & Key Definitions",
          paragraphs: [
            "Section 1: This Act may be called the Passports Act, 1967. It extends to the whole of India and applies also to citizens of India who are outside India.",
            "Section 2 defines essential statutory terms across the Act:",
          ],
          bullets: [
            "Departure: Departure from India by water, land, or air.",
            "Passport: A passport issued or deemed to have been issued under this Act.",
            "Passport Authority: An officer or authority empowered under rules made under this Act to issue passports or travel documents, and includes the Central Government.",
            "Prescribed & Travel Document: Prescribed by rules under this Act; a travel document issued or deemed to have been issued under the Act.",
          ],
        },
        {
          heading: "Sections 3–4: Requirement & Classes of Passports and Travel Documents",
          paragraphs: [
            "Section 3: No person shall depart from, or attempt to depart from, India unless they hold a valid passport or travel document.",
            "Section 4 empowers the Central Government to issue three primary classes of passports and three classes of travel documents:",
          ],
          bullets: [
            "Passports (Section 4(1)): (a) Ordinary Passport, (b) Official Passport, (c) Diplomatic Passport.",
            "Travel Documents (Section 4(2)): (a) Emergency Certificate authorising entry into India, (b) Certificate of Identity establishing identity, (c) Such other prescribed certificate or document.",
          ],
        },
        {
          heading: "Section 5: Applications, Scrutiny & Written Statement of Reasons",
          paragraphs: [
            "An application for the issue of a passport or travel document must be submitted in the prescribed form accompanied by the prescribed fee to meet special security paper, printing, lamination, and connected services.",
            "Under Section 5(2)–(3), the passport authority may issue the document, restrict endorsements for named foreign countries, or refuse the application. When refusing or restricting under clause (b) or (c), it must record brief reasons in writing and furnish a copy on demand unless barred by sovereignty, security, friendly foreign relations, or public interest.",
          ],
        },
        {
          heading: "Section 6: Grounds for Refusal of Passports & Endorsements",
          paragraphs: [
            "Section 6(1) mandates refusal of endorsements for a specific foreign country if the applicant may engage in activities prejudicial to India's sovereignty/integrity, security, friendly foreign relations, or public interest.",
            "Section 6(2) requires refusal of a passport or travel document on no other grounds than the following:",
          ],
          bullets: [
            "(a) The applicant is not a citizen of India.",
            "(b)–(d) Likely to engage outside India in activities prejudicial to India's sovereignty, integrity, security, or friendly foreign relations.",
            "(e) Convicted within the preceding 5 years by a court in India for moral turpitude with a sentence of not less than 2 years.",
            "(f) Criminal proceedings in respect of an alleged offence are pending before a criminal court in India (exempted only under G.S.R. 570(E) conditions).",
            "(g) A court warrant, summons for appearance, arrest warrant, or order prohibiting departure from India is in force.",
            "(h) Repatriated at Government expense without reimbursing the expenditure.",
            "(i) Issue is declared against public interest by the Central Government.",
          ],
        },
        {
          heading: "Sections 7–10B: Duration, Conditions, Impounding, Revocation & Suspension",
          paragraphs: [
            "Sections 7–9: Passports continue in force for the prescribed period unless revoked earlier or issued for a shorter period (which may be extended u/s 8). Conditions and forms are governed by the Passports Rules.",
            "Section 10(3): The passport authority may impound or revoke a passport if the holder is in wrongful possession, obtained it by suppressing material facts (including any second passport obtained subsequently), threatens national security/public interest, is convicted u/s 10(3)(d), faces pending criminal proceedings, breaches conditions, fails to surrender on notice, or faces a court warrant/summons.",
            "Sections 10A & 10B (added in 2002): Central Government or designated officer may suspend a passport with immediate effect for up to 4 weeks (extendable pending Section 10 proceedings) in public interest, with a right of hearing within 8 weeks.",
          ],
        },
        {
          heading: "Section 11: Statutory Right of Appeal",
          paragraphs: [
            "Any person aggrieved by an order under Section 5(2)(b)/(c), Section 7 proviso (b), or Section 10(1)/(3)/(6) may file a written appeal to the prescribed Appellate Authority within the prescribed period, accompanied by the statement of reasons and prescribed fee.",
            "No appeal lies against an order made directly by the Central Government. Every appellant must receive a reasonable opportunity to represent their case, and the Appellate Authority's order is final.",
          ],
        },
        {
          heading: "Sections 12–16: Offences, Penalties, Arrest, Search & Prosecution Sanction",
          paragraphs: [
            "Section 12(1): Departing without a valid passport (u/s 3), knowingly furnishing false information, suppressing material facts, altering entries, failing to produce the passport on demand, or using another person's passport carries imprisonment up to 2 years, fine up to ₹5,000, or both.",
            "Section 12(1A): Non-citizens applying by suppressing nationality or holding a forged passport face 1 to 5 years imprisonment and a fine of ₹10,000 to ₹50,000. Double penalty applies on repeat conviction u/s 12(4).",
            "Sections 13–14 empower authorised Customs, Police, or Emigration officers (Sub-Inspector and above) to arrest without warrant and conduct search/seizure under CrPC 1973. Under Section 15, prior sanction of the Central Government (or delegated State/UT authorities under G.S.R. 662(E)) is mandatory before instituting prosecution.",
          ],
        },
        {
          heading: "Sections 17–27: Government Ownership, Exemptions & Rule-Making Powers",
          paragraphs: [
            "Section 17 declares every passport or travel document remains at all times the property of the Central Government.",
            "Sections 19–22 authorise restrictions on travel to hostile countries (u/s 19), issue of passports to non-citizens in public interest (u/s 20), delegation of functions (u/s 21), and public-interest exemptions from any Act/Rule provisions (u/s 22).",
            "Sections 23–27 integrate the Act with Entry into India Act 1920, Emigration Act 1983, and Foreigners laws, grant rule-making authority to the Central Government (Section 24, laid before Parliament for 30 days), and repeal the Passports Ordinance, 1967.",
          ],
        },
      ],
    },
    hindi: {
      title: "पासपोर्ट अधिनियम, 1967 (1967 का अधिनियम संख्यांक 15)",
      subtitle: "अद्यतन तिथि 28/08/2020 — भारतीय पासपोर्ट एवं यात्रा-दस्तावेज़ संबंधी मूल कानून",
      citation: "1967 का अधिनियम संख्यांक 15 · अधिनियमित 24 जून, 1967",
      overview:
        "भारत के नागरिकों तथा अन्य व्यक्तियों के भारत से प्रस्थान का विनियमन करने के लिए पासपोर्ट और यात्रा-दस्तावेज़ जारी करने और उनसे संबंधित विषयों का उपबंध करने के लिए संसद द्वारा पारित मुख्य अधिनियम।",
      sections: [
        {
          heading: "धारा 1–2: संक्षिप्त नाम, विस्तार एवं परिभाषाएँ",
          paragraphs: [
            "धारा 1: यह अधिनियम 'पासपोर्ट अधिनियम, 1967' कहलाता है। इसका विस्तार सम्पूर्ण भारत पर है और यह भारत से बाहर रहने वाले भारतीय नागरिकों पर भी लागू होता है।",
            "धारा 2 के अंतर्गत प्रमुख परिभाषाएँ:",
          ],
          bullets: [
            "प्रस्थान (Departure): जल, भूमि या वायु मार्ग द्वारा भारत से बाहर प्रस्थान करना।",
            "पासपोर्ट: इस अधिनियम के अधीन जारी किया गया या जारी समझा जाने वाला पासपोर्ट।",
            "पासपोर्ट प्राधिकारी: नियमों के अधीन पासपोर्ट या यात्रा-दस्तावेज़ जारी करने के लिए सशक्त अधिकारी या प्राधिकरण (केंद्रीय सरकार सहित)।",
            "यात्रा-दस्तावेज़: अधिनियम के अंतर्गत जारी आपात प्रमाणपत्र, पहचान-पत्र या अन्य विहित दस्तावेज़।",
          ],
        },
        {
          heading: "धारा 3–4: भारत से प्रस्थान की अनिवार्यता एवं पासपोर्ट के वर्ग",
          paragraphs: [
            "धारा 3: कोई भी व्यक्ति बिना विधिमान्य पासपोर्ट या यात्रा-दस्तावेज़ के भारत से न प्रस्थान करेगा और न ही प्रस्थान का प्रयत्न करेगा।",
            "धारा 4 के अंतर्गत पासपोर्ट और यात्रा-दस्तावेज़ के निम्नलिखित वर्ग जारी किए जाते हैं:",
          ],
          bullets: [
            "पासपोर्ट के 3 वर्ग (धारा 4(1)): (क) साधारण पासपोर्ट, (ख) शासकीय पासपोर्ट, (ग) राजनयिक पासपोर्ट।",
            "यात्रा-दस्तावेज़ (धारा 4(2)): (क) आपात प्रमाणपत्र (भारत प्रवेश हेतु), (ख) पहचान-पत्र, (ग) अन्य विहित प्रमाणपत्र।",
          ],
        },
        {
          heading: "धारा 5–6: आवेदन, जांच तथा पासपोर्ट अस्वीकार करने के आधार",
          paragraphs: [
            "धारा 5 के अंतर्गत विहित प्रपत्र व निर्धारित शुल्क के साथ आवेदन प्रस्तुत किया जाता है। यदि पासपोर्ट प्राधिकारी आवेदन अस्वीकार करता है या देश-विवरण सीमित करता है, तो लिखित कारण दर्ज कर मांग करने पर प्रति प्रदान करेगा (राष्ट्रीय सुरक्षा व लोकहित अपवादों के अधीन)।",
            "धारा 6(2) के तहत पासपोर्ट केवल निम्नलिखित आधारों पर ही अस्वीकार किया जा सकता है:",
          ],
          bullets: [
            "आवेदक भारत का नागरिक न हो।",
            "विदेश में भारत की संप्रभुता, अखंडता, सुरक्षा, मित्र-संबंधों या लोकहित के प्रतिकूल गतिविधियों की संभावना हो।",
            "आवेदन से पूर्व 5 वर्षों में नैतिक अधमता से जुड़े अपराध में कम से कम 2 वर्ष के कारावास की सजा हुई हो।",
            "भारत के किसी आपराधिक न्यायालय में अपराध संबंधी कार्यवाही लंबित हो (G.S.R. 570(E) के अंतर्गत न्यायालय अनुमति से छूट संभव)।",
            "न्यायालय द्वारा गिरफ्तारी वारंट, उपस्थिति समन या देश छोड़ने पर प्रतिबंध आदेश जारी हो।",
            "सरकारी खर्च पर प्रत्यावर्तित (Repatriated) होने पर व्यय की प्रतिपूर्ति न की हो।",
          ],
        },
        {
          heading: "धारा 7–11: वैधता अवधि, जब्ती/प्रतिसंहरण, निलंबन एवं अपील",
          paragraphs: [
            "धारा 7–9 के अनुसार पासपोर्ट निर्धारित अवधि तक मान्य रहता है तथा कम अवधि के लिए जारी होने पर धारा 8 के तहत विस्तारित किया जा सकता है।",
            "धारा 10(3) के अंतर्गत गलत सूचना या तथ्य छिपाकर पासपोर्ट प्राप्त करने, राष्ट्रीय सुरक्षा या लंबित आपराधिक मामले के आधार पर पासपोर्ट जब्त (Impound) या रद्द (Revoke) किया जा सकता है। धारा 10A के तहत लोकहित में पासपोर्ट को तत्काल प्रभाव से 4 सप्ताह तक निलंबित किया जा सकता है (8 सप्ताह में सुनवाई का अवसर अनिवार्य)।",
            "धारा 11: अस्वीकृति या जब्ती आदेश से व्यथित व्यक्ति निर्धारित समय-सीमा एवं शुल्क के साथ अपीलीय प्राधिकारी के समक्ष लिखित अपील कर सकता है, जिसका निर्णय अंतिम होगा।",
          ],
        },
        {
          heading: "धारा 12–17: अपराध, दंड, गिरफ्तारी व सरकारी स्वामित्व",
          paragraphs: [
            "धारा 12(1): बिना वैध पासपोर्ट यात्रा करने, झूठी सूचना देने, महत्वपूर्ण तथ्य छिपाने, प्रविष्टियों में हेरफेर करने या किसी अन्य का पासपोर्ट उपयोग करने पर 2 वर्ष तक का कारावास या ₹5,000 तक का जुर्माना या दोनों हो सकते हैं।",
            "धारा 12(1A): गैर-नागरिक द्वारा राष्ट्रीयता छिपाकर आवेदन करने या जाली पासपोर्ट रखने पर 1 से 5 वर्ष का कारावास एवं ₹10,000 से ₹50,000 तक का जुर्माना निर्धारित है।",
            "धारा 13–15: उप-निरीक्षक या उच्च पद के पुलिस, कस्टम्स अथवा आव्रजन अधिकारी को बिना वारंट गिरफ्तारी व तलाशी का अधिकार है। धारा 15 के अंतर्गत अभियोजन (Prosecution) से पूर्व केंद्र सरकार या प्राधिकृत राज्य/संघ शासित प्रशासन की स्वीकृति आवश्यक है। धारा 17 के अनुसार प्रत्येक पासपोर्ट सदैव केंद्र सरकार की संपत्ति रहता है।",
          ],
        },
        {
          heading: "धारा 19–27: यात्रा प्रतिबंध, छूट एवं नियम बनाने की शक्ति",
          paragraphs: [
            "धारा 19 के तहत शत्रुतापूर्ण या सशस्त्र संघर्ष वाले देशों के लिए पासपोर्ट अमान्य घोषित किए जा सकते हैं। धारा 20–22 केंद्र सरकार को विशेष लोकहित में गैर-नागरिकों को पासपोर्ट जारी करने, शक्तियां प्रत्यायोजित करने और नियमों से छूट देने का अधिकार प्रदान करते हैं।",
            "धारा 24 के अंतर्गत केंद्र सरकार आधिकारिक राजपत्र में अधिसूचना द्वारा पासपोर्ट नियम बनाती है।",
          ],
        },
      ],
    },
  },
  {
    slug: "passport-rules-1980",
    cardTitle: "Passport Rules 1980",
    gazetteRef: "G.S.R. 691(E), dated 11th December, 1980 (with subsequent amendments)",
    hasSeparateHindiSource: false,
    english: {
      title: "The Passports Rules, 1980",
      subtitle: "Statutory Procedural Rules, Jurisdiction, Validities, Schedules I–V & Appellate Norms",
      citation: "Notification No. G.S.R. 691(E), dated 11th December, 1980",
      overview:
        "Framed under Section 24 of the Passports Act, 1967, the Passports Rules, 1980 define Regional Passport Offices (RPOs), passport eligibility schedules, application forms, fees, duration of validity, appellate authorities, and statutory conditions.",
      sections: [
        {
          heading: "Rules 1–4: Commencement, Definitions & Passport Authorities",
          paragraphs: [
            "Rule 1 & 2: Defines 'Act' (Passports Act, 1967), 'Form' (Schedule III), 'Miscellaneous Service' (varying entries, adding endorsements, fresh booklet for exhausted pages, etc.), and Schedules I–V.",
            "Rule 3 (Passport Authorities & Jurisdiction): Empowers officers designated in Schedule I to act as Passport Authorities for applicants ordinarily residing within their specified territories. Under Rule 3(2) proviso (amended by G.S.R. 633(E)), in exceptional and urgent cases, an officer may issue a passport for up to 24 months to a person outside their regular territorial jurisdiction.",
            "Rule 4 & Schedule II divide eligible holders for Ordinary, Official, and Diplomatic passports as well as Emergency Certificates and Certificates of Identity.",
          ],
        },
        {
          heading: "Rules 5–10: Application Forms, Statutory Fees & Refund Rules",
          paragraphs: [
            "Rule 5: Applications for fresh issue, re-issue, or miscellaneous services must be filed in the forms set out in Schedule III, accompanied by prescribed identity, address, and date of birth documents.",
            "Rule 8 & Schedule IV prescribe the scale of fees payable in India (INR) and abroad (USD/equivalent) across Normal and Tatkaal categories, booklet sizes (36 vs 60 pages), minors, lost/damaged replacements, and miscellaneous certificates (PCC / Surrender Certificate).",
            "Rule 10 (Refund of Fees): Statutory fees paid may be refunded if applied for within one year in specified eligible cases (such as excess fee paid or unutilized eligible withdrawals under prescribed instructions).",
          ],
        },
        {
          heading: "Rules 11–13: Validity Duration & Additional Passports in Special Cases",
          paragraphs: [
            "Rule 12(1): Prescribes standard 10-year validity for ordinary adult passports. For minors below 18 years, passports are issued with 5-year validity or until attaining age 18, whichever is earlier (minors aged 15–18 may opt for full 10-year validity under applicable rules).",
            "Rule 12(4) (amended in 2011): Covers minimum remaining validity / extension procedures (shortened from 6 months to 3 months threshold where prescribed).",
            "Rule 13 allows issuing an additional passport or travel document in special business, diplomatic, or travel-conflict situations (e.g., visa pages held at embassies or restricted country endorsements) with proper justification.",
          ],
        },
        {
          heading: "Rules 14–16: Appellate Authorities, Appeal Fees & Procedure",
          paragraphs: [
            "Rule 14 designates the Chief Passport Officer / Joint Secretary (PSP) / Central Government appellate authority to hear appeals filed under Section 11 of the Passports Act, 1967.",
            "Rule 15 sets the fee payable in respect of statutory appeals, and Rule 16 prescribes the procedure—ensuring records are called for and the appellant is afforded a fair hearing before a final speaking order is passed.",
          ],
        },
        {
          heading: "Rules 17–19 & Schedules I–V: Endorsements, Inspection & Conditions",
          paragraphs: [
            "Rule 17 specifies authorities and forms for special endorsements under Section 19 (restricted countries).",
            "Rule 18 identifies officers authorised to demand production of a passport for inspection (u/s 12(1)(c)), while Rule 19 binds holders to the prescribed statutory conditions printed in Schedule V (no unauthorised alteration, reporting loss immediately, custody protection, and compliance with Indian laws abroad).",
          ],
          bullets: [
            "Schedule I: Jurisdiction map of Regional Passport Offices (RPOs) across India & Indian Missions abroad.",
            "Schedule II: Eligibility categories for Ordinary, Official & Diplomatic Passports.",
            "Schedule III: Application forms, Instructions, Annexure affidavits, and Document Checklists.",
            "Schedule IV: Fee Schedule (superseded periodically by Gazette updates, latest 2026).",
            "Schedule V: Statutory conditions governing every Indian passport.",
          ],
        },
      ],
    },
    hindi: {
      title: "पासपोर्ट नियम, 1980 (The Passports Rules, 1980)",
      subtitle: "पासपोर्ट अधिनियम, 1967 की धारा 24 के अंतर्गत निर्मित प्रक्रियात्मक नियम व अनुसूचियां I–V",
      citation: "अधिसूचना सं. सा.का.नि. 691(अ), दिनांक 11 दिसम्बर, 1980 (समय-समय पर संशोधित)",
      overview:
        "पासपोर्ट अधिनियम, 1967 की धारा 24 के तहत बनाए गए ये नियम क्षेत्रीय पासपोर्ट कार्यालयों (RPO) के अधिकार क्षेत्र, आवेदन प्रपत्र, शुल्क, पासपोर्ट की वैधता अवधि, अपील प्रक्रिया और अनुसूचियों (Schedules I–V) को निर्धारित करते हैं।",
      noteBanner:
        "आधिकारिक संग्रह में इस दस्तावेज़ का मूल पाठ अंग्रेज़ी में उपलब्ध है; पाठकों की सुविधा हेतु इसके सभी प्रमुख नियमों (नियम 1 से 19 व अनुसूचियां I–V) का स्पष्ट हिंदी विवरण नीचे प्रस्तुत है।",
      sections: [
        {
          heading: "नियम 1–4: प्रारंभ, परिभाषाएँ एवं पासपोर्ट प्राधिकारी",
          paragraphs: [
            "नियम 1 व 2 के अंतर्गत 'अधिनियम' (पासपोर्ट अधिनियम, 1967), 'विविध सेवाएँ' (प्रविष्टि संशोधन, अतिरिक्त पृष्ठ समाप्त होने पर नया बुकलेट आदि) एवं अनुसूची I–V को परिभाषित किया गया है।",
            "नियम 3 (क्षेत्राधिकार): अनुसूची I में उल्लिखित अधिकारी अपने-अपने निर्दिष्ट क्षेत्रों के निवासियों के आवेदन निस्तारित करते हैं। नियम 3(2) के परंतुक (G.S.R. 633(E) द्वारा संशोधित) के तहत असाधारण व अत्यावश्यक स्थितियों में अधिकारी क्षेत्राधिकार से बाहर के आवेदक को भी अधिकतम 24 माह का पासपोर्ट जारी कर सकते हैं।",
          ],
        },
        {
          heading: "नियम 5–10: आवेदन प्रपत्र, शुल्क अनुसूची व रिफंड नियम",
          paragraphs: [
            "नियम 5 व अनुसूची III आवेदन प्रपत्रों तथा आवश्यक पहचान, पता व जन्मतिथि दस्तावेजों का विवरण देते हैं।",
            "नियम 8 व अनुसूची IV भारत में (रुपये) व विदेश में (डॉलर) सामान्य व तत्काल आवेदनों, नाबालिग बुकलेट, गुम/क्षतिग्रस्त प्रतिस्थापन तथा पीसीसी/सरेंडर प्रमाणपत्र के शुल्क तय करते हैं। नियम 10 के अंतर्गत निर्धारित परिस्थितियों में 1 वर्ष के भीतर शुल्क वापसी (Refund) का प्रावधान है।",
          ],
        },
        {
          heading: "नियम 11–13: पासपोर्ट वैधता अवधि एवं विशेष अतिरिक्त पासपोर्ट",
          paragraphs: [
            "नियम 12: वयस्कों के लिए साधारण पासपोर्ट 10 वर्ष के लिए तथा 18 वर्ष से कम आयु के नाबालिगों के लिए 5 वर्ष या 18 वर्ष की आयु पूर्ण होने तक (जो भी पहले हो) जारी किया जाता है।",
            "नियम 13 के अंतर्गत विशेष व्यावसायिक या कूटनीतिक परिस्थितियों में उचित कारणों के साथ अतिरिक्त पासपोर्ट जारी किया जा सकता है।",
          ],
        },
        {
          heading: "नियम 14–19 एवं अनुसूचियां I–V: अपील, निरीक्षण एवं शर्तें",
          paragraphs: [
            "नियम 14–16 पासपोर्ट अधिनियम की धारा 11 के तहत अपीलीय प्राधिकारी (मुख्य पासपोर्ट अधिकारी), अपील शुल्क और सुनवाई प्रक्रिया निर्धारित करते हैं।",
            "नियम 18–19 एवं अनुसूची V के अनुसार पासपोर्ट में किसी भी प्रकार का अनाधिकृत बदलाव प्रतिबंधित है तथा गुम होने पर तत्काल पुलिस व पासपोर्ट कार्यालय को सूचित करना अनिवार्य है।",
          ],
        },
      ],
    },
  },
  {
    slug: "amendment-passport-rules-1980-2011",
    cardTitle: "Amendment of various provisions of Passport Rules, 1980",
    cardDate: "23.08.2011",
    gazetteRef: "G.S.R. 633(E), dated 23rd August, 2011",
    hasSeparateHindiSource: true,
    english: {
      title: "Passports (Amendment) Rules, 2011 — Amendment of Various Provisions",
      subtitle: "Notification No. G.S.R. 633(E), New Delhi, 23rd August, 2011",
      citation: "G.S.R. 633(E) · Published in Gazette of India Extraordinary, Part II, Sec. 3(i), No. 468",
      overview:
        "Comprehensive 2011 amendment modifying Rule 3(2), Rule 8(1), Rule 12(1) & (4), Form EA(P)-13 court permission wording, Tatkaal verification & 16-document eligibility rules, fee table structures, and Annexures F & I.",
      sections: [
        {
          heading: "1. Amendment to Rule 3(2) — Outside-Jurisdiction Urgent Issuance",
          paragraphs: [
            "Substituted the provisos to Rule 3(2) to empower passport officers, in exceptional and urgent cases, to entertain applications from persons not ordinarily residing within their jurisdiction and issue a passport or travel document valid for a period not exceeding twenty-four (24) months.",
          ],
        },
        {
          heading: "2. Amendments to Rule 8(1) and Rule 12(1) & (4)",
          paragraphs: [
            "Rule 8(1) column references updated from 'column (3) or column (4)' to 'columns (3), (4) or (5)'.",
            "Rule 12(1): Omitted the words 'or 20 years as the case may be', standardizing ordinary validity duration.",
            "Rule 12(4): Shortened the period reference from 'six months' to 'three months'.",
          ],
        },
        {
          heading: "3. Form EA(P)-13 Supplementary Form (Court Permission Clarification)",
          paragraphs: [
            "In Schedule III, Part I, Form EA(P)-13 (Supplementary Form, Column 7.1 relating to pending court/criminal proceedings), the instruction 'attach NOC from the court' was replaced with 'attach written permission from the court'—eliminating ambiguity over G.S.R. 570(E) court orders.",
          ],
        },
        {
          heading: "4. Tatkaal Scheme Instructions & Expanded 16-Document Rules (Section B & D)",
          paragraphs: [
            "Clarified that under the Tatkaal scheme, applicants may submit either a Verification Certificate (Annexure F) plus Standard Affidavit (Annexure I), OR any three (3) documents out of the prescribed list of 16 documents together with Annexure I.",
            "Confirmed that under Tatkaal, no separate proof of urgency is required (except when seeking Tatkaal fee exemption for specialised medical treatment abroad), and police verification is conducted post-issuance in such cases.",
            "Under Table 3 (Serial No. 54 — Overall List of 16 Documents), at least one of the 3 documents must be a photo identity document, at least one must fall within items (a) to (j) (such as Driving Licence, Voter EPIC, Service Photo ID, SC/ST/OBC cert, Arms Licence, Property Deed, Ration Card, Pension Book, Railway ID), and names across all 3 documents must match identically.",
          ],
        },
        {
          heading: "5. Section G: Specimen Annexures F & I Updates",
          paragraphs: [
            "Updated Annexure F (Verification Certificate) and Annexure I (Standard Affidavit) by inserting fields for 'Fax Number' and 'E-mail ID' alongside 'Mobile No.' for modern contact traceability. Also catalogued 54 prior G.S.R. amendments from 1981 to 2010 in the explanatory note.",
          ],
        },
      ],
    },
    hindi: {
      title: "पासपोर्ट (संशोधन) नियम, 2011 — पासपोर्ट नियम, 1980 के विभिन्न प्रावधानों में संशोधन",
      subtitle: "अधिसूचना सं. सा.का.नि. 633(अ), नई दिल्ली, 23 अगस्त, 2011",
      citation: "सा.का.नि. 633(अ) · भारत का राजपत्र, असाधारण, भाग II, खण्ड 3(i), सं. 468",
      overview:
        "केंद्र सरकार द्वारा पासपोर्ट नियम, 1980 के नियम 3(2), नियम 8(1), नियम 12(1) व (4), प्रपत्र EA(P)-13, तत्काल दस्तावेज़ नियम, शुल्क तालिका तथा अनुबंध F व I में किए गए प्रमुख संशोधन।",
      sections: [
        {
          heading: "1. नियम 3(2) में संशोधन — क्षेत्राधिकार से बाहर अत्यावश्यक पासपोर्ट",
          paragraphs: [
            "नियम 3(2) के परंतुक को प्रतिस्थापित करते हुए यह प्रावधान किया गया कि असाधारण और अत्यावश्यक मामलों में पासपोर्ट अधिकारी अपने सामान्य क्षेत्राधिकार से बाहर निवास करने वाले व्यक्ति को भी अधिकतम 24 माह की वैधता तक का पासपोर्ट या यात्रा-दस्तावेज़ जारी कर सकता है।",
          ],
        },
        {
          heading: "2. नियम 8(1) तथा नियम 12(1) व (4) में संशोधन",
          paragraphs: [
            "नियम 8(1) में स्तंभ (3), (4) अथवा (5) का संदर्भ जोड़ा गया। नियम 12(1) से 'या 20 वर्ष' शब्दों को हटा दिया गया तथा नियम 12(4) में 'छह मास' के स्थान पर 'तीन मास' प्रतिस्थापित किया गया।",
          ],
        },
        {
          heading: "3. न्यायालय अनुमति एवं तत्काल 3-दस्तावेज़ प्रक्रिया में स्पष्टता",
          paragraphs: [
            "अनुपूरक प्रपत्र (Column 7.1) में 'न्यायालय से अनापत्ति प्रमाणपत्र (NOC) संलग्न करें' के स्थान पर 'न्यायालय से लिखित अनुमति संलग्न करें' निर्धारित किया गया।",
            "तत्काल योजना के अंतर्गत आवेदक अनुबंध 'F' (सत्यापन प्रमाणपत्र) व अनुबंध 'I' अथवा सूचीबद्ध 16 दस्तावेजों में से कोई 3 दस्तावेज़ व अनुबंध 'I' जमा कर सकते हैं। तीनों दस्तावेजों में नाम का समान होना अनिवार्य किया गया तथा अनुबंध F व I में मोबाइल नंबर के साथ फैक्स व ई-मेल विवरण जोड़ा गया।",
          ],
        },
      ],
    },
  },
  {
    slug: "issue-of-passport-criminal-case-pendency",
    cardTitle: "Issue of Passport during pendency of Criminal case",
    cardDate: "25.08.1993",
    gazetteRef: "G.S.R. 570(E), dated 25th August, 1993",
    hasSeparateHindiSource: true,
    english: {
      title: "Issue of Passport During Pendency of Criminal Case — G.S.R. 570(E)",
      subtitle: "Ministry of External Affairs Notification · 25th August, 1993",
      citation: "G.S.R. 570(E), File No. VI/401/37/79 · Gazette of India Extraordinary No. 289",
      overview:
        "Exempts citizens against whom criminal proceedings are pending before a court in India from the bar under Section 6(2)(f) of the Passports Act, 1967, provided they submit specific written permission from the concerned court subject to strict statutory conditions.",
      sections: [
        {
          heading: "Statutory Notification (Section 22(a) Exemption)",
          paragraphs: [
            "In exercise of the powers conferred by clause (a) of Section 22 of the Passports Act, 1967 (15 of 1967) and in supersession of Notification No. G.S.R. 298(E) dated 14th April, 1976, the Central Government exempts Indian citizens against whom proceedings for an alleged offence are pending before a criminal court in India—and who produce orders from the court concerned permitting them to depart from India—from the operation of Section 6(2)(f), subject to the following four mandatory conditions:",
          ],
        },
        {
          heading: "Condition (a): Determining Validity Period of the Issued Passport",
          bullets: [
            "(i) If the court order specifies a period for which the passport is to be issued, the passport shall be issued for that exact period.",
            "(ii) If no period either for the issue of the passport or for travel abroad is specified in the court order, the passport shall be issued for a period of one (1) year.",
            "(iii) If the court order permits travel abroad for less than one year without specifying passport validity, the passport shall be issued for one (1) year.",
            "(iv) If the court order permits travel abroad for a period exceeding one year without specifying passport validity, the passport shall be issued for the period of travel abroad specified in the order.",
          ],
        },
        {
          heading: "Conditions (b), (c) & (d): Further Renewal & Mandatory Undertaking",
          bullets: [
            "(b) A passport issued under (a)(ii) or (a)(iii) may be further renewed for one year at a time, provided the applicant has not travelled abroad for the period sanctioned by the court and the court order has not been cancelled or modified.",
            "(c) A passport issued under (a)(i) can be further renewed only on the basis of a fresh court order specifying a further period of validity or specifying a period for travel abroad.",
            "(d) Mandatory Undertaking: The citizen shall give an undertaking in writing to the passport issuing authority that they shall, if required by the court concerned, appear before it at any time during the continuance in force of the passport so issued.",
          ],
        },
      ],
    },
    hindi: {
      title: "आपराधिक मामले के लंबित रहने के दौरान पासपोर्ट जारी करना — सा.का.नि. 570(अ)",
      subtitle: "विदेश मंत्रालय अधिसूचना · नई दिल्ली, 25 अगस्त, 1993",
      citation: "सा.का.नि. 570(अ), सं. VI/401/37/79 · भारत का राजपत्र, असाधारण सं. 289",
      overview:
        "पासपोर्ट अधिनियम, 1967 की धारा 22(क) के अंतर्गत केंद्र सरकार द्वारा धारा 6(2)(च) से छूट प्रदान करते हुए उन भारतीय नागरिकों को पासपोर्ट जारी करने की शर्तें निर्धारित की गई हैं जिनके विरुद्ध भारत के किसी आपराधिक न्यायालय में मुकदमा लंबित है।",
      sections: [
        {
          heading: "मुख्य अधिसूचना एवं धारा 6(2)(च) से छूट",
          paragraphs: [
            "दिनांक 14 अप्रैल, 1976 की अधिसूचना संख्या सा.का.नि. 298(अ) का अधिक्रमण करते हुए केंद्रीय सरकार ने लोक-हित में ऐसे भारतीय नागरिकों को, जिनके विरुद्ध भारत के किसी आपराधिक न्यायालय में मुकदमा चल रहा है और जो संबंधित न्यायालय से भारत से बाहर जाने की अनुमति का आदेश प्रस्तुत करते हैं, अधिनियम की धारा 6(2)(च) के प्रावधानों से निम्नलिखित शर्तों पर मुक्त किया है:",
          ],
        },
        {
          heading: "शर्त (क): पासपोर्ट की वैधता अवधि का निर्धारण",
          bullets: [
            "(i) यदि न्यायालय ने विशिष्ट अवधि के लिए पासपोर्ट जारी करने के आदेश दिए हैं, तो न्यायालय के आदेश में निर्दिष्ट अवधि के लिए पासपोर्ट जारी किया जाएगा।",
            "(ii) यदि आदेश में न तो पासपोर्ट अवधि और न ही विदेश यात्रा की अवधि निर्दिष्ट है, तो पासपोर्ट 1 वर्ष के लिए जारी किया जाएगा।",
            "(iii) यदि विदेश यात्रा की अनुमति 1 वर्ष से कम की है परंतु पासपोर्ट वैधता निर्दिष्ट नहीं है, तो पासपोर्ट 1 वर्ष के लिए जारी किया जाएगा।",
            "(iv) यदि आदेश में 1 वर्ष से अधिक की विदेश यात्रा की अनुमति दी गई है परंतु पासपोर्ट वैधता निर्दिष्ट नहीं है, तो आदेश में निर्दिष्ट विदेश यात्रा अवधि के लिए जारी किया जाएगा।",
          ],
        },
        {
          heading: "शर्त (ख), (ग) एवं (घ): नवीनीकरण तथा लिखित शपथ-पत्र",
          bullets: [
            "(ख) शर्त (क)(ii) व (iii) के अंतर्गत जारी पासपोर्ट का एक वर्ष के लिए पुनः नवीनीकरण किया जा सकता है यदि आवेदक ने स्वीकृत अवधि में विदेश यात्रा न की हो और न्यायालय का आदेश रद्द या संशोधित न किया गया हो।",
            "(ग) शर्त (क)(i) के तहत जारी पासपोर्ट का नवीनीकरण केवल न्यायालय के नए आदेश के आधार पर ही किया जा सकेगा।",
            "(घ) लिखित वचन (Undertaking): नागरिक को पासपोर्ट जारी करने वाले प्राधिकारी को लिखित में यह शपथ देनी होगी कि पासपोर्ट की वैध अवधि के दौरान संबंधित न्यायालय द्वारा बुलाए जाने पर वह किसी भी समय न्यायालय के समक्ष उपस्थित होगा।",
          ],
        },
      ],
    },
  },
  {
    slug: "sanction-for-prosecution-delegation",
    cardTitle:
      "Sanction for Prosecution under Passport Act: delegation of authorities to State / UT Governments",
    cardDate: "01.12.1979",
    gazetteRef: "G.S.R. 662(E), dated 1st December, 1979",
    hasSeparateHindiSource: true,
    english: {
      title:
        "Sanction for Prosecution Under Section 15: Delegation to State & UT Governments",
      subtitle: "Ministry of External Affairs Statutory Order · 1st December, 1979",
      citation: "G.S.R. 662(E), No. VI/401/17/75 · Gazette of India Extraordinary No. 379",
      overview:
        "Delegates authority under Section 15 of the Passports Act, 1967 to all State Governments and Union Territory Administrators to grant previous sanction for prosecution of passport offences under Section 12 within their territorial jurisdictions.",
      sections: [
        {
          heading: "Full Text of Ministry of External Affairs Order G.S.R. 662(E)",
          paragraphs: [
            "New Delhi, the 1st December, 1979 — G.S.R. 662(E). In exercise of the powers conferred by section 15 of the Passports Act, 1967 (15 of 1967), and in supersession of the Order of the Government of India in the Ministry of External Affairs No. G.S.R. 53(E) dated the 31st January, 1976, the Central Government hereby authorises all the State Governments and the Administrators of the Union Territories to sanction prosecution in respect of the offences under section 12 of the said Act within their respective territorial jurisdiction.",
            "[No. VI/401/17/75] — Issued by K. D. Sharma, Joint Secretary, Ministry of External Affairs.",
          ],
        },
        {
          heading: "Legal Significance for Passport Applicants & Enforcement",
          bullets: [
            "Section 15 of the Passports Act, 1967 mandates previous sanction of the Central Government (or an authorised authority) before any criminal prosecution can be instituted for offences under the Act.",
            "Through G.S.R. 662(E), State Governments and UT Administrations hold concurrent delegated authority to grant prosecution sanction for Section 12 offences (such as travelling without a valid passport, furnishing false information, suppressing material facts, or using a forged/someone else's passport) occurring within their state or UT limits.",
          ],
        },
      ],
    },
    hindi: {
      title:
        "पासपोर्ट अधिनियम की धारा 15 के अंतर्गत अभियोजन स्वीकृति: राज्य/संघ शासित सरकारों को अधिकार प्रत्यायोजन",
      subtitle: "विदेश मंत्रालय आदेश · नई दिल्ली, 1 दिसम्बर, 1979",
      citation: "सा.का.नि. 662(अ), सं. वी. 1/401/17/75 · भारत का राजपत्र, असाधारण सं. 379",
      overview:
        "पासपोर्ट अधिनियम, 1967 की धारा 15 के अंतर्गत धारा 12 से जुड़े अपराधों में अभियोजन (Prosecution) की पूर्व स्वीकृति देने का अधिकार सभी राज्य सरकारों और केंद्र शासित प्रदेशों के प्रशासकों को प्रत्यायोजित किया गया है।",
      sections: [
        {
          heading: "विदेश मंत्रालय का आधिकारिक आदेश (सा.का.नि. 662(अ))",
          paragraphs: [
            "नई दिल्ली, 1 दिसम्बर, 1979 — सा.का.नि. 662(अ)। पासपोर्ट अधिनियम, 1967 (1967 का 15) द्वारा प्रदत्त शक्तियों का प्रयोग करते हुए और विदेश मंत्रालय, भारत सरकार की दिनांक 31 जनवरी, 1976 की अधिसूचना संख्या जी.एस.आर. 53(ई) का अधिक्रमण करते हुए, केंद्र सरकार एतद्द्वारा सभी राज्य सरकारों और संघ शासित क्षेत्रों के प्रशासकों को अपने-अपने प्रादेशिक क्षेत्राधिकार में उक्त अधिनियम की धारा 12 के अंतर्गत आने वाले अपराधों में अभियोजन की स्वीकृति देने के लिए प्राधिकृत करती है।",
            "[संख्या वी. 1/401/17/75] — के. डी. शर्मा, संयुक्त सचिव।",
          ],
        },
      ],
    },
  },
  {
    slug: "revised-documents-proof-of-date-of-birth",
    cardTitle: "Revised documents for proof of Date of birth for passport",
    cardDate: "04.03.2025",
    gazetteRef: "G.S.R. 156(E), dated 24th / 28th February, 2025",
    hasSeparateHindiSource: true,
    english: {
      title: "Revised Documents for Proof of Date of Birth — Passports (Amendment) Rules, 2025",
      subtitle: "Ministry of External Affairs Notification G.S.R. 156(E) · Published 28th Feb, 2025 (Effective Date Cutoff: 1st Oct, 2023)",
      citation: "G.S.R. 156(E), F. No. VI/401/2/5/2001 · Amends Schedule III, Section (IV)",
      overview:
        "Substitutes Clause (b) in Schedule III (Section IV, Sub-paragraph 1) of the Passports Rules, 1980, creating two clear statutory rules based on whether an applicant was born before or on/after 1st October, 2023.",
      sections: [
        {
          heading: "(I) Persons Born BEFORE 1st October, 2023 (Attach Any ONE Document)",
          paragraphs: [
            "Applicants born before 1st October, 2023 may submit any one of the following seven (7) documents as valid Proof of Date of Birth:",
          ],
          bullets: [
            "(i) Birth Certificate issued by the Registrar of Births and Deaths, Municipal Corporation, or any other authority empowered under the Registration of Births and Deaths Act, 1969 (18 of 1969).",
            "(ii) Transfer, School Leaving, or Matriculation (10th) Certificate issued by the recognised school last attended or recognised educational board containing the applicant's date of birth.",
            "(iii) Permanent Account Number (PAN) Card issued by the Income-tax Department displaying the applicant's date of birth.",
            "(iv) Extract of Service Record (for serving Government servants) or Pay Pension Order / PPO (for retired Government servants), duly attested or certified by the officer-in-charge of administration of the concerned Ministry or Department.",
            "(v) Driving Licence issued by the Transport Department of the concerned State Government containing the date of birth.",
            "(vi) Election Photo Identity Card (EPIC) issued by the Election Commission of India containing the date of birth.",
            "(vii) Insurance Policy Bond issued by Life Insurance Corporation of India (LIC) or Public Companies having the date of birth of the policy holder.",
          ],
        },
        {
          heading: "(II) Persons Born ON OR AFTER 1st October, 2023 (Mandatory Single Proof)",
          paragraphs: [
            "For any applicant born on or after 1st October, 2023, ONLY the following document is accepted as Proof of Date of Birth:",
          ],
          bullets: [
            "Birth Certificate issued by the Registrar of Births and Deaths, Municipal Corporation, or any other authority empowered under the Registration of Births and Deaths Act, 1969 (18 of 1969).",
          ],
        },
      ],
    },
    hindi: {
      title: "पासपोर्ट के लिए जन्मतिथि के संशोधित प्रमाण दस्तावेज़ — पासपोर्ट (संशोधन) नियम, 2025",
      subtitle: "विदेश मंत्रालय अधिसूचना सा.का.नि. 156(अ) · प्रकाशन 28 फरवरी, 2025 (1 अक्टूबर, 2023 कट-ऑफ नियम)",
      citation: "सा.का.नि. 156(अ), फा. सं. VI/401/2/5/2001 · अनुसूची III, खंड (IV) संशोधन",
      overview:
        "केंद्र सरकार द्वारा पासपोर्ट नियम, 1980 की अनुसूची III में जन्मतिथि के प्रमाण संबंधी प्रावधान (खंड ब) को संशोधित करते हुए 1 अक्टूबर, 2023 से पूर्व और 1 अक्टूबर, 2023 को या उसके बाद जन्मे आवेदकों के लिए स्पष्ट नियम लागू किए गए हैं।",
      sections: [
        {
          heading: "(I) 1 अक्टूबर, 2023 से पहले जन्मे व्यक्तियों के लिए (निम्न में से कोई एक दस्तावेज़)",
          bullets: [
            "(i) जन्म और मृत्यु पंजीकरण अधिनियम, 1969 के तहत जन्म एवं मृत्यु रजिस्ट्रार या नगर निगम द्वारा जारी जन्म प्रमाणपत्र।",
            "(ii) मान्यता प्राप्त विद्यालय या शिक्षा बोर्ड द्वारा जारी स्थानांतरण / स्कूल छोड़ने / मैट्रिकुलेशन प्रमाणपत्र जिसमें जन्मतिथि अंकित हो।",
            "(iii) आयकर विभाग द्वारा जारी पैन कार्ड जिसमें जन्मतिथि दर्ज हो।",
            "(iv) सरकारी सेवकों के लिए सेवा रिकॉर्ड का प्रमाणित उद्धरण या सेवानिवृत्त कर्मियों के लिए वेतन पेंशन आदेश (PPO)।",
            "(v) राज्य परिवहन विभाग द्वारा जारी ड्राइविंग लाइसेंस जिसमें जन्मतिथि अंकित हो।",
            "(vi) भारत के निर्वाचन आयोग द्वारा जारी मतदाता फोटो पहचान पत्र (EPIC) जिसमें जन्मतिथि हो।",
            "(vii) भारतीय जीवन बीमा निगम (LIC) या सार्वजनिक बीमा कंपनियों द्वारा जारी पॉलिसी बॉन्ड जिसमें जन्मतिथि दर्ज हो।",
          ],
        },
        {
          heading: "(II) 1 अक्टूबर, 2023 को या उसके बाद जन्मे व्यक्तियों के लिए (अनिवार्य दस्तावेज़)",
          bullets: [
            "केवल जन्म और मृत्यु पंजीकरण अधिनियम, 1969 (1969 का 18) के तहत जन्म और मृत्यु रजिस्ट्रार, नगर निगम या सक्षम प्राधिकारी द्वारा जारी जन्म प्रमाणपत्र ही मान्य होगा।",
          ],
        },
      ],
    },
  },
  {
    slug: "latest-passport-manual-rti-act",
    cardTitle: "Latest Passport Manual for disclosure under RTI Act",
    gazetteRef: "Compendium of Instructions / Guidelines (Updated up to 31st May, 2020)",
    hasSeparateHindiSource: false,
    english: {
      title: "Passport Manual Compendium — Proactive Disclosure Under the RTI Act",
      subtitle: "Instructions & Guidelines Relating to Issue of Passports in India / Abroad (Updated up to 31st May, 2020)",
      citation: "Ministry of External Affairs PSP Division Compendium · Sections 1–24 Administrative Guidelines",
      overview:
        "Public compendium consolidating MEA operational guidelines for Passport Issuing Authorities in India and Indian Missions abroad, covering citizen eligibility, name/DOB changes, minor/adopted/surrogate child passports, student rules, police verification, and file holds.",
      sections: [
        {
          heading: "Chapter 1: Historical Evolution & Passport Seva Architecture",
          paragraphs: [
            "Traces passport administration from the Defence of India Act, 1915 and the Indian Passport Act, 1920 (renamed Passport (Entry into India) Act, 1920) through State-level issuance until 1954, the establishment of initial RPOs (Mumbai, Kolkata, Delhi, Chennai), enactment of the Passports Act, 1967, formation of the Central Passport Organisation, and digital modernization under the Passport Seva Project (PSP).",
          ],
        },
        {
          heading: "Chapter 2: Possession, Exemptions & Passport/Travel Document Classes",
          paragraphs: [
            "Details statutory requirements under Section 3, specific categories exempted from passport possession (such as certain defence personnel or bilateral agreements with Nepal/Bhutan under prescribed ID rules), classifications of Ordinary, Official, and Diplomatic passports, Emergency Certificates, Certificates of Identity, and delegation under Section 21.",
          ],
        },
        {
          heading: "Chapter 3: Change of Personal Particulars & Police Verification",
          paragraphs: [
            "Establishes clear SOPs for Passport Issuing Authorities handling re-issue applications involving changes in name (minor spelling vs full name change with Gazette notification & newspapers), parent/spouse names, Date of Birth corrections, Place of Birth updates, change of sex/appearance, change of residential address, signature updates, and pre/post police verification protocols.",
          ],
        },
        {
          heading: "Chapters 4–6: Minors, Adopted Children, Surrogacy & Away-From-Home Students",
          paragraphs: [
            "Chapter 4 covers issuing separate passports to minors below 18 years, Annexure D consent rules, Annexure C single-parent/separated-parent declarations, custody orders, and children born abroad.",
            "Chapter 5 sets compliance guidelines for adopted children (including CARA / inter-country adoption requirements and compulsory mission intimations) as well as children born via surrogacy.",
            "Chapter 6 clarifies address proof and parental-address options for college/university students residing away from their parents' permanent residence.",
          ],
        },
        {
          heading: "Administrative Note & Statutory Disclaimer",
          paragraphs: [
            "As stated in the Compendium preface, these operational instructions guide Passport Issuing Authorities under the Passports Act, 1967 and Passports Rules, 1980, and are subject to subsequent Gazette amendments (including G.S.R. 156(E) of 2025 on DOB proofs and G.S.R. 516(E) of 2026 on revised fees).",
          ],
        },
      ],
    },
    hindi: {
      title: "सूचना के अधिकार (RTI) अधिनियम के तहत नवीनतम पासपोर्ट मैनुअल संकलन",
      subtitle: "भारत एवं विदेश में पासपोर्ट जारी करने संबंधी निर्देश/दिशानिर्देश संकलन (31 मई, 2020 तक अद्यतन)",
      citation: "विदेश मंत्रालय (PSP प्रभाग) निर्देश संकलन · पासपोर्ट अधिनियम व नियम संचालन मार्गदर्शिका",
      overview:
        "यह संकलन भारत में क्षेत्रीय पासपोर्ट कार्यालयों (RPO) और विदेशों में भारतीय दूतावासों द्वारा पासपोर्ट जारी करने संबंधी प्रमुख प्रक्रियाओं, व्यक्तिगत विवरण परिवर्तन, नाबालिग/दत्तक बच्चों, छात्रों और पुलिस सत्यापन नियमों को स्पष्ट करता है।",
      noteBanner:
        "मूल संकलन अंग्रेज़ी में जारी किया गया है; पाठकों की सुविधा हेतु इसके सभी प्रमुख अध्यायों (अध्याय 1 से 6 एवं प्रशासनिक दिशानिर्देश) का सुव्यवस्थित हिंदी सारांश यहाँ उपलब्ध है।",
      sections: [
        {
          heading: "अध्याय 1–2: ऐतिहासिक विकास, पासपोर्ट वर्ग एवं छूट प्रावधान",
          paragraphs: [
            "1915 के डिफेंस ऑफ इंडिया एक्ट और 1920 के अधिनियम से लेकर 1967 के पासपोर्ट अधिनियम, केंद्रीय पासपोर्ट संगठन (CPO) तथा पासपोर्ट सेवा प्रोजेक्ट (PSP) तक की विकास यात्रा एवं साधारण, शासकीय, राजनयिक पासपोर्ट तथा आपात प्रमाणपत्र के नियमों का विवरण।",
          ],
        },
        {
          heading: "अध्याय 3: व्यक्तिगत विवरण में परिवर्तन एवं पुलिस सत्यापन",
          paragraphs: [
            "नाम सुधार या पूर्ण नाम परिवर्तन (राजपत्र अधिसूचना व समाचार-पत्र), माता-पिता/जीवनसाथी के नाम का विवरण, जन्मतिथि या जन्मस्थान सुधार, पते व हस्ताक्षर में बदलाव तथा पूर्व/पश्चात पुलिस सत्यापन संबंधी स्पष्ट मानक प्रक्रियाएं (SOP)।",
          ],
        },
        {
          heading: "अध्याय 4–6: नाबालिग, दत्तक संतान एवं बाहर पढ़ने वाले छात्र",
          paragraphs: [
            "18 वर्ष से कम आयु के बच्चों के लिए अनुबंध D/C के नियम, कोर्ट कस्टडी मामले, दत्तक (CARA) एवं सरोगेसी मामलों के दिशानिर्देश, तथा अपने गृह जनपद से बाहर हॉस्टल/पीजी में अध्ययनरत छात्रों के लिए पते व सत्यापन के विशेष प्रावधान।",
          ],
        },
      ],
    },
  },
  {
    slug: "revision-of-fee-passport-services",
    cardTitle: "Revision of fee for Passport related services",
    cardDate: "25.06.2026",
    gazetteRef: "G.S.R. 516(E), dated 20th / 25th June, 2026 (w.e.f. 1st July, 2026)",
    hasSeparateHindiSource: true,
    english: {
      title: "Revision of Fee for Passport Related Services — Schedule IV (2026 Rules)",
      subtitle: "Passports (Amendment) Rules, 2026 · Notification G.S.R. 516(E), Effective 1st July, 2026",
      citation: "G.S.R. 516(E), F. No. 401/01/20/2025 · Substitutes Schedule IV (Rule 8)",
      overview:
        "Substitutes Schedule IV to the Passports Rules, 1980 with effect from 1st July, 2026, setting updated Normal and Tatkaal (inclusive of normal fee) scales in INR (India) and USD (Abroad), plus 10% fresh-application fee discounts for young children and senior citizens.",
      sections: [
        {
          heading: "1. Commencement & Legal Basis",
          paragraphs: [
            "Notification G.S.R. 516(E) dated 20th June, 2026 (published in the Gazette of India Extraordinary on 25th June, 2026) promulgates the Passports (Amendment) Rules, 2026, which take effect from 1st July, 2026 and replace Schedule IV (see Rule 8) in full.",
          ],
        },
        {
          heading: "2. Validity & Senior Citizen / Child 10% Discount Rules",
          bullets: [
            "Note 1: 'NA' means 'not applicable'.",
            "Note 2: Ordinary adult passports under I(a) carry validity not exceeding 10 years; minor passports under I(b) carry validity of 5 years or until attaining age 18, whichever is earlier.",
            "Note 3 (10% Discount): A discount of 10% in passport fee applies on FRESH applications (not on re-issue) for minors up to 8 years of age and senior citizens (persons above 60 years of age).",
          ],
        },
      ],
      tables: [
        {
          caption: "Schedule IV — Revised Scale of Passport & Travel Document Fees (w.e.f. 1st July, 2026)",
          headers: [
            "Sl. No.",
            "Particulars of Application",
            "Normal (India ₹)",
            "Normal (Abroad $)",
            "Tatkaal Inclusive (India ₹)",
            "Tatkaal Inclusive (Abroad $)",
          ],
          rows: [
            ["1", "Adult / 15–18 Full Validity — Fresh or Reissue (36 Pages)", "₹2,500", "$125", "₹5,000", "$250"],
            ["2", "Adult / 15–18 Full Validity — Fresh or Reissue (60 Pages)", "₹3,500", "$175", "₹6,000", "$300"],
            ["3", "Adult — Replacement for Lost or Damaged Passport (36 Pages)", "₹5,000", "$250", "₹7,500", "$375"],
            ["4", "Adult — Replacement for Lost or Damaged Passport (60 Pages)", "₹6,000", "$300", "₹8,500", "$425"],
            ["5", "Minor (<18 Years) — Fresh or Reissue (36 Pages)", "₹1,750", "$90", "₹4,250", "$215"],
            ["6", "Minor (<18 Years) — Replacement for Lost or Damaged (36 Pages)", "₹4,250", "$215", "₹6,750", "$340"],
            ["7", "Special Travel Document — Emergency Certificate", "NA", "$15", "NA", "NA"],
            ["8", "Special Travel Document — Certificate of Identity", "₹1,000", "$50", "NA", "NA"],
            ["9", "PCC / Surrender Certificate / Global Entry / Misc. Passport Certificate", "₹750", "$40", "NA", "NA"],
          ],
        },
      ],
    },
    hindi: {
      title: "पासपोर्ट संबंधी सेवाओं के लिए शुल्क में संशोधन — अनुसूची IV (संशोधन नियम, 2026)",
      subtitle: "पासपोर्ट (संशोधन) नियम, 2026 · सा.का.नि. 516(अ), 1 जुलाई, 2026 से प्रभावी",
      citation: "सा.का.नि. 516(अ), फा. सं. 401/01/20/2025 · अनुसूची IV (नियम 8) का प्रतिस्थापन",
      overview:
        "केंद्र सरकार द्वारा पासपोर्ट नियम, 1980 की अनुसूची IV को 1 जुलाई, 2026 से संशोधित करते हुए भारत (रुपये) व विदेश (डॉलर) में सामान्य तथा तत्काल (सामान्य शुल्क सहित) पासपोर्ट, गुम/क्षतिग्रस्त प्रतिस्थापन और पीसीसी/सरेंडर प्रमाणपत्र के नए शुल्क लागू किए गए हैं।",
      sections: [
        {
          heading: "1. लागू तिथि एवं वैधता नियम",
          paragraphs: [
            "अधिसूचना संख्या सा.का.नि. 516(अ), दिनांक 20 जून, 2026 (भारत का राजपत्र प्रकाशन 25 जून, 2026) के द्वारा पासपोर्ट (संशोधन) नियम, 2026 दिनांक 1 जुलाई, 2026 से प्रभावी होते हैं।",
          ],
          bullets: [
            "सामान्य वयस्क श्रेणी I(क) में पासपोर्ट की वैधता अधिकतम 10 वर्ष तथा नाबालिग श्रेणी I(ख) में 5 वर्ष या 18 वर्ष की आयु पूर्ण होने तक (जो भी पहले हो) होगी।",
            "10% शुल्क छूट: 8 वर्ष तक की आयु के नाबालिगों तथा 60 वर्ष से अधिक आयु के वरिष्ठ नागरिकों के लिए केवल नए (Fresh) आवेदनों पर पासपोर्ट शुल्क में 10% की छूट लागू होगी (पुनः जारी/Re-issue पर नहीं)।",
          ],
        },
      ],
      tables: [
        {
          caption: "अनुसूची IV (नियम 8) — पासपोर्ट व यात्रा दस्तावेज़ों की संशोधित शुल्क तालिका (1 जुलाई, 2026 से लागू)",
          headers: [
            "क्र. सं.",
            "आवेदन का विवरण",
            "सामान्य शुल्क (भारत ₹)",
            "सामान्य शुल्क (विदेश $)",
            "तत्काल कुल शुल्क (भारत ₹)",
            "तत्काल कुल शुल्क (विदेश $)",
          ],
          rows: [
            ["1", "वयस्क / 15–18 पूर्ण वैधता — नया या पुनः जारी (36 पृष्ठ)", "₹2,500", "$125", "₹5,000", "$250"],
            ["2", "वयस्क / 15–18 पूर्ण वैधता — नया या पुनः जारी (60 पृष्ठ)", "₹3,500", "$175", "₹6,000", "$300"],
            ["3", "वयस्क — गुम या क्षतिग्रस्त के बदले पासपोर्ट (36 पृष्ठ)", "₹5,000", "$250", "₹7,500", "$375"],
            ["4", "वयस्क — गुम या क्षतिग्रस्त के बदले पासपोर्ट (60 पृष्ठ)", "₹6,000", "$300", "₹8,500", "$425"],
            ["5", "नाबालिग (18 वर्ष से कम) — नया या पुनः जारी (36 पृष्ठ)", "₹1,750", "$90", "₹4,250", "$215"],
            ["6", "नाबालिग (18 वर्ष से कम) — गुम या क्षतिग्रस्त के बदले (36 पृष्ठ)", "₹4,250", "$215", "₹6,750", "$340"],
            ["7", "विशेष यात्रा दस्तावेज़ — आपात प्रमाणपत्र (Emergency Certificate)", "लागू नहीं", "$15", "लागू नहीं", "लागू नहीं"],
            ["8", "विशेष यात्रा दस्तावेज़ — पहचान प्रमाणपत्र (Certificate of Identity)", "₹1,000", "$50", "लागू नहीं", "लागू नहीं"],
            ["9", "पुलिस क्लियरेंस प्रमाणपत्र (PCC) / सरेंडर प्रमाणपत्र / GEP / अन्य विविध सेवाएँ", "₹750", "$40", "लागू नहीं", "लागू नहीं"],
          ],
        },
      ],
    },
  },
];

export const PASSPORT_ACTS_RULES_BY_SLUG: Record<string, PassportActRuleDoc> =
  Object.fromEntries(PASSPORT_ACTS_AND_RULES.map((doc) => [doc.slug, doc]));

export const PASSPORT_ACTS_RULES_FAQS = [
  {
    q: "Can I read every Indian Passport Act and MEA Rule on the website in both English and Hindi?",
    a: "Yes. Every document in our Passport Acts & Rules library offers both dedicated English (/english) and Hindi (/hindi) URLs directly on our web pages so citizens can read statutory rules comfortably in their preferred language without downloading PDFs.",
  },
  {
    q: "What does G.S.R. 570(E) say about issuing a passport when a criminal case is pending?",
    a: "Under G.S.R. 570(E) dated 25 August 1993, citizens facing pending criminal court proceedings in India may still be issued a passport (exempting Section 6(2)(f)) if they submit specific written permission from the concerned court and a written undertaking to appear whenever summoned.",
  },
  {
    q: "What changed under the 2025 Date of Birth proof notification (G.S.R. 156(E))?",
    a: "Effective from the 2025 amendment, applicants born on or after 1st October 2023 must submit an official Birth Certificate issued under the Registration of Births and Deaths Act, 1969, whereas persons born before 1st October 2023 may submit any 1 of the 7 prescribed DOB proofs (Birth Certificate, 10th/School Leaving Certificate, PAN, Govt Service/PPO, Driving Licence, EPIC Voter ID, or LIC Policy Bond).",
  },
  {
    q: "What are the revised passport fees effective 1st July 2026 under G.S.R. 516(E)?",
    a: "Under the Passports (Amendment) Rules, 2026 (w.e.f. 1st July 2026), ordinary 36-page adult passport fee is ₹2,500 Normal (₹5,000 Tatkaal), 60-page is ₹3,500 Normal (₹6,000 Tatkaal), minor 36-page is ₹1,750 Normal (₹4,250 Tatkaal), and PCC / Surrender Certificate is ₹750. Fresh applications for children up to 8 years and senior citizens above 60 receive a 10% discount.",
  },
];
