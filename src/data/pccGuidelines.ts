export type PccLanguage = "english" | "hindi";

export interface PccSubSection {
  label: string;
  intro?: string;
  bullets: string[];
}

export interface PccLocalizedData {
  lang: PccLanguage;
  pageTitle: string;
  headerBadge: string;
  sourceMeta: string;
  whatIsTitle: string;
  whatIsBody: string;
  whatIsNote: string;
  section2Title: string;
  ecrSectionTitle: string;
  ecrListTitle: string;
  ecrCountries: string[];
  ecrCategories: PccSubSection[];
  nonEcrTitle: string;
  nonEcrBullets: string[];
  dependentTitle: string;
  dependentBullets: string[];
  abroadTitle: string;
  abroadItems: { label: string; text: string }[];
  foreignNationalNoteTitle: string;
  foreignNationalNoteText: string;
  referenceFooter: string;
}

export const PCC_GUIDELINES_DATA: Record<PccLanguage, PccLocalizedData> = {
  english: {
    lang: "english",
    pageTitle: "Police Clearance Certificate (PCC) — Official Guidelines & Document Checklist",
    headerBadge: "MINISTRY OF EXTERNAL AFFAIRS, GOVERNMENT OF INDIA",
    sourceMeta: "Source: Ministry of External Affairs (MEA) • Last Updated: 03 Apr 2026",
    whatIsTitle: "1. What is a Police Clearance Certificate (PCC)?",
    whatIsBody:
      "A Police Clearance Certificate (PCC) is issued to Indian Passport holders who have applied for Residential Status, Employment, a Long-Term Visa, or Immigration.",
    whatIsNote:
      "Note: PCC cannot be issued to persons going abroad on a Tourist Visa.",
    section2Title: "2. Documents Required to Apply for a PCC in India",
    ecrSectionTitle: "I. Applicants Going to ECR Countries for Employment Purpose",
    ecrListTitle: "List of 17 Emigration Check Required (ECR) Countries:",
    ecrCountries: [
      "1. United Arab Emirates",
      "2. Yemen",
      "3. Kingdom of Saudi Arabia",
      "4. Sudan",
      "5. Qatar",
      "6. Afghanistan",
      "7. Oman",
      "8. Indonesia",
      "9. Kuwait",
      "10. Syria",
      "11. Bahrain",
      "12. Lebanon",
      "13. Malaysia",
      "14. Thailand",
      "15. Libya",
      "16. Iraq",
      "17. Jordan",
    ],
    ecrCategories: [
      {
        label: "A. Skilled / Semi-Skilled Workers (Direct Individual Employment)",
        intro:
          "For individuals who entered into an employment contract directly with a foreign employer (not through a Recruiting Agent registered with the Protectorate of Emigrants). Submit copies of the following (originals for scrutiny and return):",
        bullets: [
          "Old passport in original with self-attested photocopy of its first two and last two pages, including the ECR/Non-ECR page and page of observation (if any).",
          "Proof of Present Address (in case of change of address).",
          "Self-attested copy of Employment Contract with the foreign employer.",
          "Copy of Valid Visa (if already obtained), along with an Official English translation if the visa is not in English.",
        ],
      },
      {
        label: "B. Unskilled / Women Workers (Direct Individual Employment)",
        intro:
          "For unskilled workers and women (not below 30 years of age) seeking direct employment abroad without a Recruiting Agent. Submit copies of the following (originals for scrutiny and return):",
        bullets: [
          "Old passport in original with self-attested photocopy of its first two and last two pages, including the ECR/Non-ECR page and page of observation (if any).",
          "Proof of Present Address (in case of change of address).",
          "Employment contract from the foreign employer duly attested by the Indian Mission, or a Permission Letter from the concerned Indian Mission/Post.",
          "Copy of Valid Visa (if already obtained), along with an Official English translation if the visa is not in English.",
        ],
      },
      {
        label: "C. Skilled / Semi-Skilled Workers (Through Recruiting Agents)",
        intro:
          "For workers hired through Recruiting Agents (RA) registered with the Protectorate of Emigrants (licensed agents listed at www.emigrate.gov.in):",
        bullets: [
          "Old passport in original with self-attested photocopy of its first two and last two pages, including the ECR/Non-ECR page and page of observation (if any).",
          "Proof of Present Address (in case of change of address).",
          "Copies of Original Employment Contract, Demand Letter, and Power of Attorney from the foreign employer duly attested by the Recruiting Agent (RA).",
          "Copy of Valid Registration Certificate issued by the Protectorate of Emigrants, Ministry of Overseas Indian Affairs, Govt. of India.",
        ],
      },
      {
        label: "D. Unskilled / Women Workers (Through Recruiting Agents)",
        bullets: [
          "All documents required for skilled/semi-skilled workers applying through Recruiting Agents (listed in Section C above).",
          "All employment documents (Employment Contract, Demand Letter, and Power of Attorney) must also be duly attested by the concerned Indian Mission.",
        ],
      },
    ],
    nonEcrTitle: "II. Applicants Emigrating to Non-ECR Countries",
    nonEcrBullets: [
      "Old passport in original with self-attested photocopy of its first two and last two pages, including the ECR/Non-ECR page and page of observation (if any).",
      "Proof of Present Address (in case of change of address).",
      "Documentary proof of applying for Residential Status, Employment (copy of Employment Contract), Long-Term Visa, or Immigration.",
    ],
    dependentTitle: "III. Dependent Family Members (Both ECR & Non-ECR Countries)",
    dependentBullets: [
      "Old passport in original with self-attested photocopy of its first two and last two pages, including the ECR/Non-ECR page and page of observation (if any).",
      "Proof of Present Address (in case of change of address).",
      "Sponsorship declaration by the person sponsoring the emigration of the PCC applicant.",
    ],
    abroadTitle: "3. Indian Nationals Staying Abroad (Applying at an Indian Mission)",
    abroadItems: [
      {
        label: "Application Form",
        text: "Download the PCC application form from the website of the respective Indian Mission and submit it along with the required supporting documents.",
      },
      {
        label: "Document Checklist",
        text: "Verify the exact checklist of supporting documents with the concerned Indian Mission via their website or in person.",
      },
      {
        label: "Issuance Procedure",
        text: "Upon receiving the PCC application and documents, the Indian Mission forwards the request to the concerned Passport Issuing Authority (PIA) in India. Once the status report is received from the PIA, the Mission issues the PCC to the applicant.",
      },
    ],
    foreignNationalNoteTitle: "Note for Foreign Nationals:",
    foreignNationalNoteText:
      "Foreign nationals must obtain a Police Clearance Certificate from the District Police or the Foreigners Regional Registration Office (FRRO) at their place of residence in India. Copies of such a certificate may be attested by the Indian Mission upon production of the original.",
    referenceFooter:
      "Reference: Ministry of External Affairs, Government of India — Police Clearance Certificate (PCC) Portal",
  },
  hindi: {
    lang: "hindi",
    pageTitle: "पुलिस क्लीयरेंस सर्टिफिकेट (PCC) — आधिकारिक दिशानिर्देश एवं दस्तावेज़ सूची",
    headerBadge: "विदेश मंत्रालय, भारत सरकार (MINISTRY OF EXTERNAL AFFAIRS, GOVT. OF INDIA)",
    sourceMeta: "स्रोत: विदेश मंत्रालय (MEA) • अंतिम अपडेट: 03 अप्रैल 2026",
    whatIsTitle: "1. पुलिस क्लीयरेंस सर्टिफिकेट (PCC) क्या है?",
    whatIsBody:
      "पुलिस क्लीयरेंस सर्टिफिकेट (PCC) उन भारतीय पासपोर्ट धारकों को जारी किया जाता है जिन्होंने आवासीय स्थिति (Residential Status), रोजगार (Employment), दीर्घकालिक वीज़ा (Long-Term Visa), या आप्रवासन (Immigration) के लिए आवेदन किया है।",
    whatIsNote:
      "नोट: टूरिस्ट वीज़ा (Tourist Visa) पर विदेश जाने वाले व्यक्तियों को PCC जारी नहीं किया जा सकता है।",
    section2Title: "2. भारत में PCC के लिए आवेदन करने हेतु आवश्यक दस्तावेज़",
    ecrSectionTitle: "I. रोजगार के उद्देश्य से ECR देशों में जाने वाले आवेदकों के लिए दस्तावेज़",
    ecrListTitle: "17 उत्प्रवास जांच आवश्यक (ECR - Emigration Check Required) देशों की सूची:",
    ecrCountries: [
      "1. संयुक्त अरब अमीरात (UAE)",
      "2. यमन",
      "3. सऊदी अरब साम्राज्य",
      "4. सूडान",
      "5. कतर",
      "6. अफ़ग़ानिस्तान",
      "7. ओमान",
      "8. इंडोनेशिया",
      "9. कुवैत",
      "10. सीरिया",
      "11. बहरीन",
      "12. लेबनान",
      "13. मलेशिया",
      "14. थाईलैंड",
      "15. लीबिया",
      "16. इराक",
      "17. जॉर्डन",
    ],
    ecrCategories: [
      {
        label: "क. कुशल / अर्ध-कुशल श्रमिक (व्यक्तिगत रूप से सीधे रोजगार हेतु)",
        intro:
          "जिन व्यक्तियों ने विदेशी नियोक्ता के साथ सीधे रोजगार अनुबंध किया है (उत्प्रवास संरक्षक के पास पंजीकृत भर्ती एजेंट के माध्यम से नहीं), उन्हें निम्नलिखित दस्तावेज़ों की प्रतियां जमा करनी होंगी (जांच और वापसी हेतु मूल दस्तावेज़ साथ लाएं):",
        bullets: [
          "मूल पुराना पासपोर्ट (Old Passport) तथा उसके पहले दो और अंतिम दो पृष्ठों की स्व-सत्यापित फोटोकॉपी, जिसमें ECR/Non-ECR पृष्ठ और अवलोकन पृष्ठ (यदि कोई हो) शामिल हो।",
          "वर्तमान पते का प्रमाण (पता बदलने की स्थिति में)।",
          "विदेशी नियोक्ता के साथ किए गए रोजगार अनुबंध (Employment Contract) की स्व-सत्यापित प्रति।",
          "वैध वीज़ा (Valid Visa) की प्रति (यदि वीज़ा पहले ही प्राप्त हो चुका है); यदि वीज़ा अंग्रेजी में नहीं है, तो उसका आधिकारिक अंग्रेजी अनुवाद संलग्न करें।",
        ],
      },
      {
        label: "ख. अकुशल / महिला श्रमिक (व्यक्तिगत रूप से सीधे रोजगार हेतु)",
        intro:
          "विदेश में बिना किसी भर्ती एजेंट के सीधे रोजगार चाहने वाले अकुशल श्रमिकों और महिलाओं (आयु 30 वर्ष से कम न हो) के लिए निम्नलिखित दस्तावेज़ आवश्यक हैं (जांच और वापसी हेतु मूल दस्तावेज़ साथ लाएं):",
        bullets: [
          "मूल पुराना पासपोर्ट तथा उसके पहले दो और अंतिम दो पृष्ठों की स्व-सत्यापित फोटोकॉपी, जिसमें ECR/Non-ECR पृष्ठ और अवलोकन पृष्ठ (यदि कोई हो) शामिल हो।",
          "वर्तमान पते का प्रमाण (पता बदलने की स्थिति में)।",
          "भारतीय मिशन द्वारा विधिवत सत्यापित विदेशी नियोक्ता का रोजगार अनुबंध, या संबंधित भारतीय मिशन/पोस्ट से प्राप्त अनुमति पत्र (Permission Letter)।",
          "वैध वीज़ा की प्रति (यदि पहले ही प्राप्त हो चुका है); यदि वीज़ा अंग्रेजी में नहीं है, तो उसका आधिकारिक अंग्रेजी अनुवाद संलग्न करें।",
        ],
      },
      {
        label: "ग. कुशल / अर्ध-कुशल श्रमिक (भर्ती एजेंटों के माध्यम से)",
        intro:
          "उत्प्रवास संरक्षक के पास पंजीकृत भर्ती एजेंटों (RA) के माध्यम से अनुबंध करने वाले श्रमिकों के लिए (लाइसेंस प्राप्त एजेंटों की सूची www.emigrate.gov.in पर उपलब्ध है):",
        bullets: [
          "मूल पुराना पासपोर्ट तथा उसके पहले दो और अंतिम दो पृष्ठों की स्व-सत्यापित फोटोकॉपी, जिसमें ECR/Non-ECR पृष्ठ और अवलोकन पृष्ठ (यदि कोई हो) शामिल हो।",
          "वर्तमान पते का प्रमाण (पता बदलने की स्थिति में)।",
          "भर्ती एजेंट (RA) द्वारा विधिवत सत्यापित विदेशी नियोक्ता के मूल रोजगार अनुबंध, मांग पत्र (Demand Letter) और मुख्तारनामा (Power of Attorney) की प्रतियां।",
          "उत्प्रवास संरक्षक (Protectorate of Emigrants), प्रवासी भारतीय कार्य मंत्रालय, भारत सरकार द्वारा जारी वैध पंजीकरण प्रमाण पत्र की प्रति।",
        ],
      },
      {
        label: "घ. अकुशल / महिला श्रमिक (भर्ती एजेंटों के माध्यम से)",
        bullets: [
          "भर्ती एजेंटों के माध्यम से आवेदन करने वाले कुशल/अर्ध-कुशल श्रमिकों के लिए निर्धारित सभी दस्तावेज़ (उपरोक्त खंड 'ग' में सूचीबद्ध)।",
          "इसके अतिरिक्त, सभी रोजगार दस्तावेज़ (रोजगार अनुबंध, मांग पत्र और मुख्तारनामा) संबंधित भारतीय मिशन द्वारा विधिवत सत्यापित होने चाहिए।",
        ],
      },
    ],
    nonEcrTitle: "II. Non-ECR देशों में जाने वाले आवेदकों के लिए आवश्यक दस्तावेज़",
    nonEcrBullets: [
      "मूल पुराना पासपोर्ट तथा उसके पहले दो और अंतिम दो पृष्ठों की स्व-सत्यापित फोटोकॉपी, जिसमें ECR/Non-ECR पृष्ठ और अवलोकन पृष्ठ (यदि कोई हो) शामिल हो।",
      "वर्तमान पते का प्रमाण (पता बदलने की स्थिति में)।",
      "आवासीय स्थिति, रोजगार (रोजगार अनुबंध की प्रति), दीर्घकालिक वीज़ा या आप्रवासन के लिए आवेदन करने का दस्तावेज़ी प्रमाण।",
    ],
    dependentTitle: "III. आश्रित परिवार के सदस्य (ECR और Non-ECR दोनों देशों के लिए)",
    dependentBullets: [
      "मूल पुराना पासपोर्ट तथा उसके पहले दो और अंतिम दो पृष्ठों की स्व-सत्यापित फोटोकॉपी, जिसमें ECR/Non-ECR पृष्ठ और अवलोकन पृष्ठ (यदि कोई हो) शामिल हो।",
      "वर्तमान पते का प्रमाण (पता बदलने की स्थिति में)।",
      "PCC आवेदक के उत्प्रवास को प्रायोजित (Sponsor) करने वाले व्यक्ति द्वारा दिया गया प्रायोजन घोषणा पत्र (Sponsorship Declaration)।",
    ],
    abroadTitle: "3. विदेश में रहने वाले भारतीय नागरिक (भारतीय मिशन में आवेदन प्रक्रिया)",
    abroadItems: [
      {
        label: "आवेदन पत्र",
        text: "संबंधित भारतीय मिशन की वेबसाइट से PCC आवेदन पत्र डाउनलोड करें और निर्धारित सहायक दस्तावेज़ों के साथ जमा करें।",
      },
      {
        label: "दस्तावेज़ सूची",
        text: "आवश्यक दस्तावेज़ों की सटीक सूची के लिए संबंधित भारतीय मिशन की वेबसाइट देखें या व्यक्तिगत रूप से संपर्क करें।",
      },
      {
        label: "जारी करने की प्रक्रिया",
        text: "आवश्यक दस्तावेज़ों के साथ PCC आवेदन प्राप्त होने पर, भारतीय मिशन आवेदन को भारत में संबंधित पासपोर्ट जारी करने वाले प्राधिकरण (PIA) को भेजता है। PIA से स्थिति रिपोर्ट प्राप्त होने पर मिशन आवेदक को PCC जारी करता है।",
      },
    ],
    foreignNationalNoteTitle: "विदेशी नागरिकों के लिए नोट:",
    foreignNationalNoteText:
      "विदेशी नागरिकों को भारत में अपने निवास स्थान के जिला पुलिस कार्यालय या विदेशी क्षेत्रीय पंजीकरण कार्यालय (FRRO) से पुलिस क्लीयरेंस सर्टिफिकेट प्राप्त करना होगा। मूल प्रमाण पत्र प्रस्तुत करने पर भारतीय मिशन द्वारा इसकी प्रतियां सत्यापित की जा सकती हैं।",
    referenceFooter:
      "संदर्भ: विदेश मंत्रालय, भारत सरकार — पुलिस क्लीयरेंस सर्टिफिकेट (PCC) पोर्टल",
  },
};
