/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Annexures & PDFs
      {
        source: "/annexures",
        destination: "/passport-annexures",
        permanent: true,
      },
      {
        source: "/blogs",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/articles/annexure-d-passport.html",
        destination: "/passport-annexures",
        permanent: true,
      },
      {
        source: "/articles/annexure-d-passport",
        destination: "/passport-annexures",
        permanent: true,
      },
      {
        source: "/articles/annexure-e-passport.html",
        destination: "/passport-annexures",
        permanent: true,
      },
      {
        source: "/pdf/annexure_D",
        destination: "/passport-annexures",
        permanent: true,
      },

      // Status, Dispatch & Police Verification
      {
        source: "/articles/passport-application-status.html",
        destination: "/passport-police-verification-guide",
        permanent: true,
      },
      {
        source: "/articles/passport-dispatch-status.html",
        destination: "/passport-police-verification-guide",
        permanent: true,
      },
      {
        source: "/articles/passport-police-verification-rules.html",
        destination: "/passport-police-verification-guide",
        permanent: true,
      },
      {
        source: "/articles/passport-seva-police-verification.html",
        destination: "/passport-police-verification-guide",
        permanent: true,
      },

      // Fees & Booklet
      {
        source: "/passport-fees-india",
        destination: "/charges",
        permanent: true,
      },
      {
        source: "/pcc",
        destination: "/police-clearance-certificate-pcc",
        permanent: true,
      },
      {
        source: "/pcc/:lang",
        destination: "/police-clearance-certificate-pcc",
        permanent: true,
      },
      {
        source: "/articles/passport-fees-structure.html",
        destination: "/charges",
        permanent: true,
      },
      {
        source: "/articles/jumbo-passport-60-pages.html",
        destination: "/charges",
        permanent: true,
      },

      // Fresh, Appointment, Student & Minor
      {
        source: "/articles/passport-appointment-booking.html",
        destination: "/fresh-passport-india",
        permanent: true,
      },
      {
        source: "/articles/passport-seva.html",
        destination: "/fresh-passport-india",
        permanent: true,
      },
      {
        source: "/articles/fresh-passport-application.html",
        destination: "/fresh-passport-india",
        permanent: true,
      },
      {
        source: "/articles/student-passport-application.html",
        destination: "/fresh-passport-india",
        permanent: true,
      },
      {
        source: "/articles/passport-for-minors.html",
        destination: "/fresh-passport-india",
        permanent: true,
      },

      // Renewal, Reissue, NRI & Lost/Damaged
      {
        source: "/articles/passport-renewal-online.html",
        destination: "/passport-renewal-india",
        permanent: true,
      },
      {
        source: "/articles/passport-reissue-guide.html",
        destination: "/passport-renewal-india",
        permanent: true,
      },
      {
        source: "/articles/NRI-passport-renewal.html",
        destination: "/passport-renewal-india",
        permanent: true,
      },
      {
        source: "/articles/lost-damaged-passport.html",
        destination: "/lost-damaged-passport-india",
        permanent: true,
      },

      // Tatkaal & PCC
      {
        source: "/articles/tatkal-passport-documents.html",
        destination: "/tatkaal-3-out-of-13-documents-rule",
        permanent: true,
      },
      {
        source: "/articles/pcc-police-clearance-certificate.html",
        destination: "/police-clearance-certificate-pcc",
        permanent: true,
      },

      // Corrections, ECR/ECNR & Special Passports
      {
        source: "/articles/ecnr-vs-ecr-passport.html",
        destination: "/passport-document-checklist",
        permanent: true,
      },
      {
        source: "/articles/passport-address-change.html",
        destination: "/passport-document-checklist",
        permanent: true,
      },
      {
        source: "/articles/passport-name-change.html",
        destination: "/passport-document-checklist",
        permanent: true,
      },
      {
        source: "/articles/passport-date-of-birth-change.html",
        destination: "/passport-document-checklist",
        permanent: true,
      },
      {
        source: "/articles/official-diplomatic-passport.html",
        destination: "/faqs",
        permanent: true,
      },
      {
        source: "/articles/surrender-indian-passport.html",
        destination: "/faqs",
        permanent: true,
      },

      // Legacy PHP & Static Files
      {
        source: "/index.php/contact-us",
        destination: "/",
        permanent: true,
      },
      {
        source: "/index.php/blog",
        destination: "/faqs",
        permanent: true,
      },
      {
        source: "/blog.php",
        destination: "/faqs",
        permanent: true,
      },
      {
        source: "/privacy_policy.html",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/refund-policy",
        destination: "/payment-policy",
        permanent: true,
      },

      // Catch-All Fallbacks (use :path+ on /articles so live /articles page stays intact)
      {
        source: "/articles/:path+",
        destination: "/faqs",
        permanent: true,
      },
      {
        source: "/index.php/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
