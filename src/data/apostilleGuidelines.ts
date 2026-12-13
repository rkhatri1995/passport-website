export type ApostilleLanguage = "english" | "hindi";

export interface ApostilleProcedureStep {
  stepLabel: string;
  description: string;
  agencies?: string[];
}

export interface ApostilleNoteCard {
  title: string;
  paragraphs: string[];
}

export interface ApostilleFeeRow {
  serviceType: string;
  meaFee: string;
  outsourceServiceCharge: string;
  outsourceScanningCharge: string;
}

export interface ApostilleContactOffice {
  officeTitle: string;
  ministry: string;
  addressLines: string[];
  details: string[];
}

export interface ApostilleLocalizedData {
  lang: ApostilleLanguage;
  pageTitle: string;
  headerBadge: string;
  sourceMeta: string;
  introBody: string;
  types: {
    numberTitle: string;
    paragraphs: string[];
  }[];
  procedureSectionTitle: string;
  eSanadLabel: string;
  eSanadText: string;
  nonESanadHeading: string;
  nonESanadSteps: ApostilleProcedureStep[];
  importantNotesTitle: string;
  importantNotes: ApostilleNoteCard[];
  decentralizedCitiesTitle: string;
  decentralizedCities: string[];
  feesSectionTitle: string;
  meaFeeSummaryLabel: string;
  meaFeeSummaryText: string;
  outsourceFeeHeading: string;
  outsourceFeeIntro: string;
  feeHeaders: {
    serviceType: string;
    meaFee: string;
    outsourceService: string;
    outsourceScanning: string;
  };
  feeRows: ApostilleFeeRow[];
  contactSectionTitle: string;
  contactOffices: ApostilleContactOffice[];
  referenceFooter: string;
}

export const APOSTILLE_GUIDELINES_DATA: Record<
  ApostilleLanguage,
  ApostilleLocalizedData
> = {
  english: {
    lang: "english",
    pageTitle: "Attestation / Apostille — Official MEA Guidelines & Fee Structure",
    headerBadge:
      "MINISTRY OF EXTERNAL AFFAIRS, GOVERNMENT OF INDIA — CONSULAR SERVICES",
    sourceMeta:
      "Source: Ministry of External Affairs, Government of India — Consular Services • Last Updated On: 28 Nov 2026",
    introBody:
      "The Ministry of External Affairs attests original documents/true copies of documents for use abroad. Attestation done by the Ministry of External Affairs is of two types:",
    types: [
      {
        numberTitle: "1. Apostille",
        paragraphs: [
          "India, since 2005, is a member of the Hague Convention of October 5, 1961 that abolished the requirement of legalization of foreign public documents. Apostille is acceptable in all member-countries of the Convention.",
          "Apostille is done for personal documents like birth/death/marriage certificates, Affidavits, Power of Attorney, etc., and educational documents like degree, diploma, matriculation and secondary level certificates, etc.",
          "As India is a member of the Hague Apostille Convention, 1961, no further attestation or legalization of a document apostilled by a member country should be required for using such apostilled document in India. An apostilled document should, therefore, be treated as a legalized document for all purposes in India by all concerned, in accordance with the international obligation under the Convention.",
        ],
      },
      {
        numberTitle: "2. Normal Attestation",
        paragraphs: [
          "This is done for all the countries which are not a member of the Hague Convention and where Apostille is not accepted.",
        ],
      },
    ],
    procedureSectionTitle: "Procedure for Attestation / Apostille",
    eSanadLabel: "A. e-Sanad:",
    eSanadText:
      "e-Service for verification & attestation of documents of Indian Citizens.",
    nonESanadHeading:
      "B. Attestation / Apostille of Documents Not Covered Under e-Sanad",
    nonESanadSteps: [
      {
        stepLabel: "Step 1: Authentication of Documents",
        description:
          "Applicant Regional Authentication Centres (RACs) authenticate the documents prior to submission.",
      },
      {
        stepLabel:
          "Step 2: Deposition of Documents with Authorized Outsource Service Provider",
        description:
          "Submit documents to one of the designated Outsource Agency centres:",
        agencies: [
          "M/s BLS International Services Ltd.",
          "M/s Superb Enterprises Pvt. Ltd.",
          "M/s IVS Global Services Private Ltd.",
          "M/s Alhind Tours & Travels Pvt. Ltd.",
        ],
      },
      {
        stepLabel: "Step 3: Receipt of Apostilled / Attested Documents",
        description:
          "Collect the apostilled or attested documents from the respective Outsource agencies.",
      },
    ],
    importantNotesTitle: "Important Notes",
    importantNotes: [
      {
        title: "Legalisation of Documents",
        paragraphs: [
          "The Ministry of External Affairs legalises the documents on the basis of the signature of the designated signing authorities of the State Government/Union Territory/Chambers of Commerce. Hence, it does not take responsibility of the contents of the documents.",
        ],
      },
      {
        title: "Outsourcing of Receipt and Delivery of Documents",
        paragraphs: [
          "As a result of outsourcing of receipt and delivery of documents for attestation/Apostille with effect from July 2012, no document is directly accepted from individuals at the Ministry of External Affairs Counter at CPV Division, Patiala House Annexe, New Delhi. The original document/true copy is to be submitted directly to any of the outsourced service providers along with a photocopy of the document and a photocopy of the Passport of the applicant. It would be pertinent to point out that the Ministry does not legalize photocopies. Applicants are advised not to rely on unauthorised persons/touts for Apostille or Attestation services.",
        ],
      },
      {
        title: "Decentralization of Attestation / Apostille Services",
        paragraphs: [
          "W.e.f. January 01, 2019, Attestation/Apostille services have been decentralized to Branch Secretariats/RPOs in 16 cities: Ahmedabad, Bengaluru, Bhopal, Chennai, Chandigarh, Cochin, New Delhi, Guwahati, Hyderabad, Kolkata, Lucknow, Mumbai, Panaji, Jaipur, Patna, and Thiruvananthapuram. NORKA ROOTS, a public sector company under the Department of Non-Resident Keralite Affairs, Government of Kerala, is authorized to submit documents for Attestation/Apostille by RPO, Thiruvananthapuram.",
          "Applicants are requested to approach their respective Branch Secretariats/RPOs as enumerated above through the outsourced service providers for obtaining the requisite services of apostille/attestation as required.",
        ],
      },
    ],
    decentralizedCitiesTitle:
      "16 Decentralized Branch Secretariats / RPOs (w.e.f. Jan 01, 2019)",
    decentralizedCities: [
      "Ahmedabad",
      "Bengaluru",
      "Bhopal",
      "Chennai",
      "Chandigarh",
      "Cochin",
      "New Delhi",
      "Guwahati",
      "Hyderabad",
      "Kolkata",
      "Lucknow",
      "Mumbai",
      "Panaji",
      "Jaipur",
      "Patna",
      "Thiruvananthapuram",
    ],
    feesSectionTitle: "Fees for Apostille and Normal Attestation",
    meaFeeSummaryLabel: "MEA Fee Summary:",
    meaFeeSummaryText:
      "A fee of Rs. 50 is payable for Apostille of a document (w.e.f. 21 December 2016, payment by means of postal orders has been discontinued). Normal Attestation is done free of cost by MEA.",
    outsourceFeeHeading: "Outsourced Agencies Fee Structure",
    outsourceFeeIntro:
      "As the Ministry of External Affairs (MEA) is not accepting documents directly from the applicant/individual, all documents for the purpose of Attestation/Apostille by MEA are to be submitted and collected from the designated outsourced agencies. The fee chargeable is as follows:",
    feeHeaders: {
      serviceType: "Type of Service",
      meaFee: "MEA Fee",
      outsourceService: "Outsource Service Charge",
      outsourceScanning: "Outsource Scanning Charge",
    },
    feeRows: [
      {
        serviceType: "Apostille",
        meaFee: "Rs. 50 per apostille sticker",
        outsourceServiceCharge: "Rs. 84 per document",
        outsourceScanningCharge: "Rs. 3 per page",
      },
      {
        serviceType: "Attestation",
        meaFee: "Free of Cost",
        outsourceServiceCharge: "Rs. 84 per document",
        outsourceScanningCharge: "Rs. 3 per page",
      },
    ],
    contactSectionTitle: "Contact & Grievance Redressal",
    contactOffices: [
      {
        officeTitle: "Attestation Section / Apostille Cell",
        ministry: "Ministry of External Affairs",
        addressLines: [
          "Jawahar Lal Nehru Bhawan, Janpath Marg,",
          "New Delhi - 110011",
        ],
        details: [
          "Phone (Attestation): 011-23088403",
          "Phone (Apostille): 011-23088404",
        ],
      },
      {
        officeTitle: "CPV Division",
        ministry: "Ministry of External Affairs",
        addressLines: [
          "Patiala House Annexe, Tilak Marg,",
          "New Delhi - 110001",
        ],
        details: [
          "Email: usattestation@mea.gov.in",
          "Email: soatt1@mea.gov.in | sooi@mea.gov.in",
        ],
      },
    ],
    referenceFooter:
      "Source: Ministry of External Affairs, Government of India — Consular Services (Last Updated On: 28 Nov 2026)",
  },

  hindi: {
    lang: "hindi",
    pageTitle: "सत्यापन / एपोस्टील (Attestation / Apostille) — आधिकारिक दिशानिर्देश एवं शुल्क",
    headerBadge: "विदेश मंत्रालय, भारत सरकार — कांसुलर सेवाएं",
    sourceMeta:
      "स्रोत: विदेश मंत्रालय, भारत सरकार — कांसुलर सेवाएं • अंतिम अद्यतन: 28 नवंबर 2026",
    introBody:
      "विदेश मंत्रालय विदेशों में उपयोग के लिए मूल दस्तावेजों / दस्तावेजों की सत्य प्रतियों (True Copies) का सत्यापन करता है। विदेश मंत्रालय द्वारा किया जाने वाला सत्यापन दो प्रकार का होता है:",
    types: [
      {
        numberTitle: "1. एपोस्टील (Apostille)",
        paragraphs: [
          "भारत, वर्ष 2005 से, 5 अक्टूबर 1961 के हेग कन्वेंशन (Hague Convention) का सदस्य है, जिसने विदेशी सार्वजनिक दस्तावेजों के वैधीकरण (Legalization) की आवश्यकता को समाप्त कर दिया है। एपोस्टील इस कन्वेंशन के सभी सदस्य देशों में मान्य है।",
          "एपोस्टील व्यक्तिगत दस्तावेजों जैसे जन्म / मृत्यु / विवाह प्रमाण पत्र, शपथ पत्र (Affidavits), मुख्तारनामा (Power of Attorney) आदि, तथा शैक्षणिक दस्तावेजों जैसे डिग्री, डिप्लोमा, मैट्रिक और माध्यमिक स्तर के प्रमाण पत्रों आदि के लिए किया जाता है।",
          "चूंकि भारत हेग एपोस्टील कन्वेंशन, 1961 का सदस्य है, इसलिए किसी सदस्य देश द्वारा एपोस्टील किए गए दस्तावेज का भारत में उपयोग करने के लिए उसके किसी और सत्यापन या वैधीकरण की आवश्यकता नहीं होनी चाहिए। अतः, कन्वेंशन के तहत अंतर्राष्ट्रीय दायित्व के अनुसार, एपोस्टील किए गए दस्तावेज को भारत में सभी संबंधित पक्षों द्वारा सभी उद्देश्यों के लिए एक वैध दस्तावेज माना जाना चाहिए।",
        ],
      },
      {
        numberTitle: "2. सामान्य सत्यापन (Normal Attestation)",
        paragraphs: [
          "यह उन सभी देशों के लिए किया जाता है जो हेग कन्वेंशन के सदस्य नहीं हैं और जहां एपोस्टील स्वीकार नहीं किया जाता है।",
        ],
      },
    ],
    procedureSectionTitle: "सत्यापन / एपोस्टील की प्रक्रिया",
    eSanadLabel: "क. ई-सनद (e-Sanad):",
    eSanadText:
      "भारतीय नागरिकों के दस्तावेजों के सत्यापन और प्रमाणीकरण के लिए ई-सेवा।",
    nonESanadHeading:
      "ख. ई-सनद के अंतर्गत न आने वाले दस्तावेजों का सत्यापन / एपोस्टील",
    nonESanadSteps: [
      {
        stepLabel:
          "चरण 1: दस्तावेजों का प्रमाणीकरण (Authentication of Documents)",
        description:
          "जमा करने से पहले आवेदक के क्षेत्रीय प्रमाणीकरण केंद्र (RACs) दस्तावेजों को प्रमाणित करते हैं।",
      },
      {
        stepLabel:
          "चरण 2: अधिकृत आउटसोर्स सेवा प्रदाता के पास दस्तावेज जमा करना",
        description:
          "निम्नलिखित नामित आउटसोर्स एजेंसी केंद्रों में से किसी एक में दस्तावेज जमा करें:",
        agencies: [
          "मेसर्स बीएलएस इंटरनेशनल सर्विसेज लिमिटेड (M/s BLS International Services Ltd.)",
          "मेसर्स सुपर्ब एंटरप्राइजेज प्राइवेट लिमिटेड (M/s Superb Enterprises Pvt. Ltd.)",
          "मेसर्स आईवीएस ग्लोबल सर्विसेज प्राइवेट लिमिटेड (M/s IVS Global Services Private Ltd.)",
          "मेसर्स अलहिंद टूर्स एंड ट्रैवल्स प्राइवेट लिमिटेड (M/s Alhind Tours & Travels Pvt. Ltd.)",
        ],
      },
      {
        stepLabel: "चरण 3: एपोस्टील / सत्यापित दस्तावेजों की प्राप्ति",
        description:
          "संबंधित आउटसोर्स एजेंसियों से एपोस्टील या सत्यापित दस्तावेज प्राप्त करें।",
      },
    ],
    importantNotesTitle: "महत्वपूर्ण नोट्स",
    importantNotes: [
      {
        title: "दस्तावेजों का वैधीकरण",
        paragraphs: [
          "विदेश मंत्रालय राज्य सरकार / केंद्र शासित प्रदेश / चैंबर्स ऑफ कॉमर्स के नामित हस्ताक्षरकर्ता प्राधिकारियों के हस्ताक्षर के आधार पर दस्तावेजों का वैधीकरण करता है। इसलिए, मंत्रालय दस्तावेजों की सामग्री की जिम्मेदारी नहीं लेता है।",
        ],
      },
      {
        title: "दस्तावेजों की प्राप्ति और वितरण की आउटसोर्सिंग",
        paragraphs: [
          "जुलाई 2012 से सत्यापन / एपोस्टील के लिए दस्तावेजों की प्राप्ति और वितरण की आउटसोर्सिंग के परिणामस्वरूप, सीपीवी डिवीजन, पटियाला हाउस एनेक्सी, नई दिल्ली स्थित विदेश मंत्रालय के काउंटर पर व्यक्तियों से सीधे कोई भी दस्तावेज स्वीकार नहीं किया जाता है। मूल दस्तावेज / सत्य प्रति को दस्तावेज की एक फोटोकॉपी और आवेदक के पासपोर्ट की एक फोटोकॉपी के साथ सीधे किसी भी आउटसोर्स सेवा प्रदाता को जमा करना होगा। यह स्पष्ट किया जाता है कि मंत्रालय फोटोकॉपी का वैधीकरण नहीं करता है। आवेदकों को सलाह दी जाती है कि वे एपोस्टील या सत्यापन सेवाओं के लिए अनधिकृत व्यक्तियों / दलालों पर भरोसा न करें।",
        ],
      },
      {
        title: "सत्यापन / एपोस्टील सेवाओं का विकेंद्रीकरण",
        paragraphs: [
          "01 जनवरी 2019 से, सत्यापन / एपोस्टील सेवाओं को 16 शहरों में स्थित शाखा सचिवालयों / क्षेत्रीय पासपोर्ट कार्यालयों (RPOs) में विकेंद्रीकृत कर दिया गया है: अहमदाबाद, बेंगलुरु, भोपाल, चेन्नई, चंडीगढ़, कोचीन, नई दिल्ली, गुवाहाटी, हैदराबाद, कोलकाता, लखनऊ, मुंबई, पणजी, जयपुर, पटना और तिरुवनंतपुरम। केरल सरकार के अनिवासी केरलवासी मामले विभाग के अधीन एक सार्वजनिक क्षेत्र की कंपनी, नोरका रूट्स (NORKA ROOTS), आरपीओ तिरुवनंतपुरम द्वारा सत्यापन / एपोस्टील के लिए दस्तावेज जमा करने हेतु अधिकृत है।",
          "आवेदकों से अनुरोध है कि वे आवश्यक एपोस्टील / सत्यापन सेवाओं को प्राप्त करने के लिए आउटसोर्स सेवा प्रदाताओं के माध्यम से ऊपर उल्लिखित अपने संबंधित शाखा सचिवालयों / आरपीओ से संपर्क करें।",
        ],
      },
    ],
    decentralizedCitiesTitle:
      "16 विकेंद्रीकृत शाखा सचिवालय / क्षेत्रीय पासपोर्ट कार्यालय (01 जनवरी 2019 से प्रभावी)",
    decentralizedCities: [
      "अहमदाबाद",
      "बेंगलुरु",
      "भोपाल",
      "चेन्नई",
      "चंडीगढ़",
      "कोचीन",
      "नई दिल्ली",
      "गुवाहाटी",
      "हैदराबाद",
      "कोलकाता",
      "लखनऊ",
      "मुंबई",
      "पणजी",
      "जयपुर",
      "पटना",
      "तिरुवनंतपुरम",
    ],
    feesSectionTitle: "एपोस्टील और सामान्य सत्यापन के लिए शुल्क",
    meaFeeSummaryLabel: "विदेश मंत्रालय (MEA) शुल्क सारांश:",
    meaFeeSummaryText:
      "किसी दस्तावेज के एपोस्टील के लिए 50 रुपये का शुल्क देय है (21 दिसंबर 2016 से पोस्टल ऑर्डर के माध्यम से भुगतान बंद कर दिया गया है)। सामान्य सत्यापन विदेश मंत्रालय द्वारा निःशुल्क (Free of Cost) किया जाता है।",
    outsourceFeeHeading: "आउटसोर्स एजेंसियों की शुल्क संरचना",
    outsourceFeeIntro:
      "चूंकि विदेश मंत्रालय (MEA) आवेदक / व्यक्ति से सीधे दस्तावेज स्वीकार नहीं कर रहा है, इसलिए विदेश मंत्रालय द्वारा सत्यापन / एपोस्टील के उद्देश्य से सभी दस्तावेज नामित आउटसोर्स एजेंसियों के पास ही जमा किए जाने हैं और वहीं से प्राप्त किए जाने हैं। देय शुल्क का विवरण इस प्रकार है:",
    feeHeaders: {
      serviceType: "सेवा का प्रकार",
      meaFee: "विदेश मंत्रालय (MEA) शुल्क",
      outsourceService: "आउटसोर्स सेवा शुल्क",
      outsourceScanning: "आउटसोर्स स्कैनिंग शुल्क",
    },
    feeRows: [
      {
        serviceType: "एपोस्टील (Apostille)",
        meaFee: "50 रुपये प्रति एपोस्टील स्टिकर",
        outsourceServiceCharge: "84 रुपये प्रति दस्तावेज",
        outsourceScanningCharge: "3 रुपये प्रति पृष्ठ",
      },
      {
        serviceType: "सत्यापन (Attestation)",
        meaFee: "निःशुल्क (Free of Cost)",
        outsourceServiceCharge: "84 रुपये प्रति दस्तावेज",
        outsourceScanningCharge: "3 रुपये प्रति पृष्ठ",
      },
    ],
    contactSectionTitle: "संपर्क और शिकायत निवारण",
    contactOffices: [
      {
        officeTitle: "सत्यापन अनुभाग / एपोस्टील प्रकोष्ठ",
        ministry: "विदेश मंत्रालय (Ministry of External Affairs)",
        addressLines: [
          "जवाहरलाल नेहरू भवन, जनपथ मार्ग,",
          "नई दिल्ली - 110011",
        ],
        details: [
          "फ़ोन (सत्यापन): 011-23088403",
          "फ़ोन (एपोस्टील): 011-23088404",
        ],
      },
      {
        officeTitle: "सीपीवी डिवीजन (CPV Division)",
        ministry: "विदेश मंत्रालय (Ministry of External Affairs)",
        addressLines: [
          "पटियाला हाउस एनेक्सी, तिलक मार्ग,",
          "नई दिल्ली - 110001",
        ],
        details: [
          "ईमेल: usattestation@mea.gov.in",
          "ईमेल: soatt1@mea.gov.in | sooi@mea.gov.in",
        ],
      },
    ],
    referenceFooter:
      "स्रोत: विदेश मंत्रालय, भारत सरकार — कांसुलर सेवाएं (अंतिम अद्यतन: 28 नवंबर 2026)",
  },
};
