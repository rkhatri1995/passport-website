"use client";

import React, { useState } from "react";
import { 
  ChevronDown, 
  HelpCircle, 
  MessageCircle, 
  ArrowRight,
  CheckCircle,
  FileText
} from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQCategory {
  id: string;
  title: string;
  count: number;
  description: string;
  items: FAQItem[];
}

const FAQ_DATA: FAQCategory[] = [
  {
    id: "passport",
    title: "Passport Application",
    count: 5,
    description: "Rules for Fresh, Tatkaal, Renewal, Minor and Damaged Indian Passport applications.",
    items: [
      {
        q: "What is the difference between Normal and Tatkaal passport processing?",
        a: "Normal passport processing takes 10 to 20 business days with mandatory pre-police verification. Tatkaal passport processing is an expedited service prioritized by the MEA, dispatching booklets within 1 to 3 business days with post-issuance police verification, provided all 3-of-13 Tatkaal compliance documents are verified."
      },
      {
        q: "What documents are strictly required for a fresh adult passport application?",
        a: "You need 3 primary proofs: (1) Proof of Identity (Aadhaar Card, Voter ID, or PAN), (2) Proof of Date of Birth (Birth Certificate or 10th Class Secondary School Marksheet), and (3) Proof of Current Residential Address (Aadhaar, utility bill, or bank passbook with photo). For Non-ECR status, matriculation or higher degree certificate is mandatory."
      },
      {
        q: "Can I apply if there is a name or date-of-birth mismatch between my Aadhaar and 10th certificate?",
        a: "No. Passport Seva Kendras strictly reject applications containing any character or date mismatches. Minor differences can be updated on your Aadhaar card before the appointment. For major name or surname changes, a Central Gazette notification with two newspaper publication clippings is required."
      },
      {
        q: "How does the police verification process work for standard passport applications?",
        a: "Once your biometric appointment is cleared at the PSK, your file is electronically routed to your jurisdictional police station. An investigating officer verifies your residential stay, checks local criminal records, and requires two resident neighbor witness signatures along with your original documents."
      },
      {
        q: "What should I do if my passport booklet pages are exhausted before the expiry date?",
        a: "You must apply for a Passport Re-issue under the 'Exhaustion of Pages' category. You can choose either a standard 36-page booklet or a 60-page Jumbo booklet. Your previous passport will be cancelled and returned, and a new passport booklet with a new number will be issued."
      }
    ]
  },
  {
    id: "aadhaar",
    title: "Aadhaar Card Services",
    count: 5,
    description: "Biometric updates, mobile number linking, and demographic corrections under UIDAI.",
    items: [
      {
        q: "How long does it take for an Aadhaar mobile number update to become active?",
        a: "A mobile number update conducted at an authorized Aadhaar Seva Kendra typically updates in the central UIDAI database within 24 to 72 hours, enabling OTP verification for passports, PAN, and banking."
      },
      {
        q: "What documents are valid address proofs for updating residential address on Aadhaar?",
        a: "Valid address proofs include Electricity/Water/Piped Gas bills (under 3 months old), Bank Passbook with stamped photograph, Registered Rent Agreement, Voter ID card, or Passport. If documents are missing, an MP/MLA/Gazetted Officer Certificate on UIDAI Standard Format can be used."
      },
      {
        q: "Can I change my Date of Birth in Aadhaar more than once?",
        a: "No. UIDAI allows Date of Birth correction only ONCE in a lifetime. It requires a digital Birth Certificate issued by the Registrar of Births and Deaths or Municipal Corporation. Any subsequent request requires special approval from UIDAI Regional Office."
      },
      {
        q: "Is in-person attendance mandatory for Aadhaar biometric updates?",
        a: "Yes. Biometric updates (iris scan, 10 fingerprints, and facial photograph) require physical presence at an authorized Aadhaar center. Mandatory biometric updates are free for children at ages 5 and 15."
      },
      {
        q: "How do I unlock and open a downloaded e-Aadhaar PDF file?",
        a: "The password is an 8-character code consisting of the first 4 letters of your name in CAPITAL letters followed by your 4-digit Year of Birth (e.g., if name is RAHUL SHARMA born in 1995, password is RAHU1995)."
      }
    ]
  },
  {
    id: "pan",
    title: "PAN Card Application",
    count: 5,
    description: "New PAN issuance, instant e-PAN, corrections, and mandatory Aadhaar-PAN linking.",
    items: [
      {
        q: "Can I obtain an Instant e-PAN within 30 minutes?",
        a: "Yes. Adult Indian citizens with an active Aadhaar linked to their mobile phone number can generate an instant, digitally signed e-PAN via the Income Tax e-Filing portal free of cost in under 30 minutes."
      },
      {
        q: "What is the procedure for correcting name or father's name on a PAN card?",
        a: "You submit Form 'Request for New PAN Card with Changes/Correction in PAN Data' (CSF form). Supporting identity proof (Aadhaar or 10th Certificate) must exactly match the proposed changes. A newly printed physical PVC card is dispatched within 7–10 days."
      },
      {
        q: "What happens if I fail to link my PAN with my Aadhaar card?",
        a: "Under Section 139AA of the Income Tax Act, an unlinked PAN becomes 'Inoperative'. You cannot file income tax returns, claim tax refunds, open major bank accounts, or execute foreign travel transactions until re-activated with prescribed statutory fee."
      },
      {
        q: "Can a minor child (below 18 years) be issued a PAN card?",
        a: "Yes. Minor PAN cards are applied by parents or legal guardians as Representative Assessees. The card carries the minor's name and parent's signature without a photo. Upon turning 18, it must be upgraded to an adult PAN with photo and specimen signature."
      },
      {
        q: "How do I order a physical plastic/PVC reprint of a lost PAN card?",
        a: "You can place a reprint order online through the NSDL (Protean) or UTIITSL reprint portal by providing your PAN number and Aadhaar. The card is printed and couriered to your registered address within 7 to 10 working days."
      }
    ]
  },
  {
    id: "voter",
    title: "Voter Card Services",
    count: 5,
    description: "New voter registration, constituency shifting, Form 6/8 filing, and digital e-EPIC.",
    items: [
      {
        q: "Which form is required to enroll as a new voter (first-time voter)?",
        a: "Indian citizens aged 18 years and above apply using Form 6 on the Election Commission of India (ECI) Voter Service Portal. Proof of age and proof of ordinary residence are required."
      },
      {
        q: "How do I transfer my Voter ID if I shifted to a new city or constituency?",
        a: "Submit Form 8 for 'Shifting of Residence'. This automatically shifts your electoral entry to the new assembly constituency and invalidates your previous entry, preventing dual voting violations."
      },
      {
        q: "Can I download a digital color Voter ID card (e-EPIC) on my phone?",
        a: "Yes. Registered voters with a unique registered mobile number can download the official PDF e-EPIC directly from the Voters Service Portal (voters.eci.gov.in). It carries a secure QR code and is legally valid across all polling stations."
      },
      {
        q: "How is the voter application verified by the Booth Level Officer (BLO)?",
        a: "After online submission, your assigned local BLO visits your residential address for physical field verification of your family details and address, followed by approval by the Electoral Registration Officer (ERO)."
      },
      {
        q: "Can Non-Resident Indians (NRIs) vote and apply for a Voter ID?",
        a: "Yes. Overseas Indian citizens residing abroad who have not acquired foreign citizenship can enroll as Overseas Electors by filing Form 6A along with a certified copy of their valid Indian passport."
      }
    ]
  },
  {
    id: "birth",
    title: "Birth Certificate",
    count: 5,
    description: "Civil Registration System (CRS), delayed registration orders, and Municipal issuance.",
    items: [
      {
        q: "What is the legal deadline for registering a birth in India without penalty?",
        a: "Under the Registration of Births and Deaths Act 1969, a birth must be registered within 21 days of occurrence with the local Registrar (Municipal Corporation / Gram Panchayat) without any late fee."
      },
      {
        q: "What is the procedure for delayed birth registration after 1 year?",
        a: "Registration after 1 year requires a Non-Availability of Birth Certificate (NABC) from the registrar, hospital discharge slips, parent affidavits, and an official order from the Sub-Divisional Magistrate (SDM) / Executive Magistrate."
      },
      {
        q: "Can a child's name be added to a Birth Certificate after several years?",
        a: "Yes. If the birth was initially registered without a formal name, parents can add the child's name within 12 months without fee, and up to 15 years with prescribed statutory fees at the Municipal Registrar's counter."
      },
      {
        q: "Is a digitally generated QR-code Birth Certificate valid for MEA passport verification?",
        a: "Yes. Computerized birth certificates generated from state civil registration portals (such as CRS, Saral Haryana, or MCD) with digital signatures or verified QR codes are fully accepted at all Passport Seva Kendras."
      },
      {
        q: "What is a Non-Availability of Birth Certificate (NABC) and when is it required?",
        a: "An NABC is an official government declaration issued by the Municipal Registrar certifying that no birth record exists for the applicant in historical archives. It is mandatory for delayed registrations and foreign immigration visas (such as US Green Cards)."
      }
    ]
  },
  {
    id: "death",
    title: "Death Certificate",
    count: 5,
    description: "Legal death registration, hospital records, delayed SDM sanction, and certified copies.",
    items: [
      {
        q: "Who is authorized to report and register a death in the family?",
        a: "For institutional deaths, the medical officer in charge issues the medical certificate of cause of death. For home deaths, the head of household or nearest relative registers it within 21 days with the local registrar."
      },
      {
        q: "What documents are required to obtain a legal Death Certificate?",
        a: "You need the hospital death summary or cremation/burial ground receipt, Aadhaar cards of the deceased and applicant/informant, proof of residence, and the completed municipal application form."
      },
      {
        q: "How is delayed death registration processed after 30 days?",
        a: "Registration between 30 days and 1 year requires permission from the District Registrar / SDM with late fees. Beyond 1 year, an Executive Magistrate's formal order based on police inquiry and revenue verification is mandatory."
      },
      {
        q: "How many certified copies of a Death Certificate should a family obtain?",
        a: "It is recommended to obtain 5 to 10 government-certified copies. Separate original or attested copies are required for bank accounts, life insurance claims, property succession, vehicle transfer, and pension settlements."
      },
      {
        q: "Can spelling errors in the deceased person's name on a Death Certificate be corrected?",
        a: "Yes. Corrections are made by submitting historical identity proofs (Aadhaar, PAN, Voter ID) along with a sworn affidavit before the Registrar of Births and Deaths at the jurisdictional municipal office."
      }
    ]
  },
  {
    id: "caste",
    title: "Caste Certificate",
    count: 5,
    description: "SC, ST, OBC and Non-Creamy Layer (NCL) revenue verification, Tehsildar approvals.",
    items: [
      {
        q: "What are the primary documents needed to prove lineage for a Caste Certificate?",
        a: "Key proofs include paternal lineage documents: father's or grandfather's pre-notified caste certificate, pre-1950/1966 land revenue records showing caste, paternal school leaving certificates, and family ration cards."
      },
      {
        q: "What is the difference between an OBC Central List and State List certificate?",
        a: "State List OBC certificates are valid for state government recruitments and state universities. Central List OBC certificates comply with Government of India formats and are required for UPSC, SSC, NEET, IITs, and Central Government jobs."
      },
      {
        q: "What is the validity period of an OBC Non-Creamy Layer (NCL) certificate?",
        a: "An OBC-NCL certificate is valid for 1 financial year (from April 1 to March 31). Eligibility depends on gross parental annual income being below ₹8 Lakhs for the preceding 3 consecutive financial years."
      },
      {
        q: "Can a married woman obtain a Caste Certificate using her husband's caste documents?",
        a: "No. Under Indian constitutional law, caste status is acquired strictly by birth and cannot change through marriage. A woman must produce her father's lineage and parental native documents."
      },
      {
        q: "How long does revenue Patwari and Tehsildar verification take for Caste Certificates?",
        a: "Online applications through E-District or Saral Haryana portals take approximately 10 to 15 working days following Halqa Patwari field inquiry, Kanungo reporting, and Tehsildar digital signature."
      }
    ]
  },
  {
    id: "income",
    title: "Income Certificate",
    count: 5,
    description: "Annual gross household income verification for scholarships, fee concessions, and subsidies.",
    items: [
      {
        q: "What is the purpose and standard validity of an official Income Certificate?",
        a: "It certifies annual household income for government scholarships, college tuition fee waivers, EWS quota verification, and social welfare subsidies. It is valid for 1 financial year."
      },
      {
        q: "What documents must salaried vs self-employed applicants submit?",
        a: "Salaried individuals submit Form 16, Salary Slips (last 3 months), and Income Tax Returns (ITR-V). Self-employed applicants provide an affidavit of income, 6 months bank statements, and business registration or property tax receipts."
      },
      {
        q: "Who is the competent issuing authority for an Income Certificate?",
        a: "The certificate is investigated by the local Halqa Patwari / Revenue Inspector and formally issued under the digital signature of the Tehsildar, Naib Tehsildar, or Sub-Divisional Magistrate (SDM)."
      },
      {
        q: "Is agricultural income included when calculating total family income?",
        a: "Yes. Revenue guidelines require declaring all sources: agricultural income (based on land revenue girdawari), business profits, rental yields, interest earnings, and pension."
      },
      {
        q: "Can employers or colleges verify an Income Certificate online?",
        a: "Yes. All modern government income certificates carry an electronic Certificate Number and a secure QR code that can be authenticated instantly on the respective state government E-District portal."
      }
    ]
  },
  {
    id: "ews",
    title: "EWS Certification Guidance",
    count: 5,
    description: "10% Economically Weaker Section reservation eligibility, asset criteria, and renewals.",
    items: [
      {
        q: "Who is eligible for the 10% EWS reservation in jobs and university admissions?",
        a: "General category citizens not covered under SC, ST, or OBC reservations, whose gross family annual income from all sources is strictly below ₹8 Lakhs for the financial year prior to application."
      },
      {
        q: "What are the specific property exclusions that disqualify an applicant from EWS?",
        a: "Families owning: (1) 5 acres of agricultural land and above, (2) Residential flat of 1000 sq ft and above, (3) Residential plot of 100 sq yards and above in notified municipalities, or (4) Residential plot of 200 sq yards in non-notified areas are excluded."
      },
      {
        q: "Who is included in the definition of 'Family' when calculating EWS income?",
        a: "The term 'Family' includes the applicant, their parents, spouse, siblings below the age of 18 years, and children below the age of 18 years. Incomes of adult married siblings or grandparents are excluded."
      },
      {
        q: "Is the EWS certificate format different for Central Government vs State Government jobs?",
        a: "Yes. Central institutions (UPSC, SSC, NEET, JEE, Central Universities) require the Annexure-I format prescribed by DoPT. Some states have customized annexures, income slabs, or distinct property rules for state recruitment."
      },
      {
        q: "How often must an EWS certificate be renewed?",
        a: "An EWS certificate is valid for one financial year. Because income and tax filing update every year, candidates must obtain a fresh EWS certificate after April 1st based on the preceding financial year's audited revenue."
      }
    ]
  }
];

export default function FaqSection({ onOpenWizard }: { onOpenWizard?: (service?: string) => void }) {
  const [activeCategoryId, setActiveCategoryId] = useState("passport");
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(0);

  const activeCategory = FAQ_DATA.find((c) => c.id === activeCategoryId) || FAQ_DATA[0];

  const handleCategoryChange = (id: string) => {
    setActiveCategoryId(id);
    setOpenQuestionIdx(0); // Reset to open the first question of the new category
  };

  const toggleQuestion = (idx: number) => {
    setOpenQuestionIdx(openQuestionIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-8 sm:py-12 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black text-white text-xs font-mono font-bold mb-3 shadow-xs">
          <HelpCircle className="w-3.5 h-3.5 text-white" />
          <span>HELP &amp; KNOWLEDGE BASE</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-black tracking-tight leading-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
          Select any government document topic below to view verified compliance answers, procedural timelines, and MEA guidelines.
        </p>
      </div>

      {/* Main FAQ Layout: Black & White Monochrome Sidebar (Topics) + Animated Questions Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Black & White Topics Sidebar */}
        <div className="lg:col-span-4 rounded-3xl bg-black p-3 sm:p-4 text-white shadow-xl border border-neutral-800">
          <div className="px-3 py-2 mb-2 border-b border-neutral-800 flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-300">
              Select Category
            </span>
            <span className="text-[11px] font-mono text-neutral-500">
              9 Topics
            </span>
          </div>

          <div className="space-y-1.5">
            {FAQ_DATA.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  type="button"
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-black font-bold shadow-md"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900 font-medium"
                  }`}
                >
                  <span className="text-sm tracking-tight">{cat.title}</span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-bold font-mono transition-colors ${
                      isActive
                        ? "bg-black text-white shadow-xs"
                        : "bg-neutral-800 text-neutral-300"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Help Card inside Black Sidebar */}
          <div className="mt-4 p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 text-white">
            <div className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-white" />
              <span>Need Immediate Guidance?</span>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed mb-3">
              Our Sonipat POPSK adjacent desk verifies document checklists daily.
            </p>
            <a
              href="https://wa.me/917082942901?text=Hi%2C%20I%20have%20a%20question%20regarding%20my%20documents."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors shadow-xs"
            >
              <span>WhatsApp Us</span>
              <ArrowRight className="w-3 h-3 text-black" />
            </a>
          </div>
        </div>

        {/* Right Column: Animated Questions & Answers Container */}
        <div className="lg:col-span-8 flex flex-col">
          {/* Key on activeCategoryId forces re-triggering of smooth slide-in animation */}
          <div
            key={activeCategoryId}
            className="animate-faq-slide rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 shadow-xl"
          >
            {/* Active Category Header */}
            <div className="flex flex-wrap items-center justify-between pb-4 mb-6 border-b border-neutral-200 gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-neutral-100 text-black border border-neutral-200 text-[11px] font-mono font-bold mb-1">
                  <FileText className="w-3 h-3 text-black" />
                  <span>CATEGORY QUESTIONS</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-neutral-900">
                  {activeCategory.title}
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {activeCategory.description}
                </p>
              </div>

              <div className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200">
                5 Questions
              </div>
            </div>

            {/* 5 Questions Accordion with Ease Animation */}
            <div className="space-y-3">
              {activeCategory.items.map((item, idx) => {
                const isOpen = openQuestionIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-[#FAF7F2] border-black shadow-sm"
                        : "bg-white border-neutral-200 hover:border-neutral-400"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleQuestion(idx)}
                      className="w-full flex items-center justify-between gap-4 p-4 text-left transition-colors cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md shrink-0 mt-0.5 transition-colors duration-200 ${
                          isOpen ? "bg-black text-white" : "bg-neutral-100 text-neutral-600 group-hover:bg-neutral-200"
                        }`}>
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-bold text-neutral-900 leading-snug">
                          {item.q}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-300 ease-in-out ${
                          isOpen ? "rotate-180 text-black" : "group-hover:text-black"
                        }`}
                      />
                    </button>

                    {/* Smooth Ease-In-Out Animated Accordion Drawer */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-4 pb-4 pt-1 text-xs sm:text-[13px] text-neutral-700 leading-relaxed font-sans border-t border-neutral-200/60 ml-9">
                          <p>{item.a}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Assistance & Action Callout */}
            <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4 bg-neutral-50 p-4 rounded-2xl">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-black shrink-0" />
                <span className="text-xs text-neutral-700 font-medium">
                  Need personalized assistance for <strong>{activeCategory.title}</strong>?
                </span>
              </div>

              {onOpenWizard && (
                <button
                  type="button"
                  onClick={() => onOpenWizard("Fresh Passport")}
                  className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs ml-auto cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Slide Animation Styles */}
      <style jsx global>{`
        @keyframes faqSlideIn {
          0% {
            opacity: 0;
            transform: translateX(18px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-faq-slide {
          animation: faqSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}
