export const studyPackages = [
  {
    id: "single",
    name: "Single course",
    priceLabel: "£5",
    compareAtLabel: "£10",
    saveLabel: "50% off",
    amount: "5.00",
    description: "Christmas Special Offer. One course, half price.",
    features: [
      "One course from the library",
      "Study online, in your own time",
      "Progress saved as you go",
      "Certificate when you finish",
      "UK bank transfer",
    ],
    highlighted: false,
  },
  {
    id: "bundle",
    name: "10 in 1 bundle",
    priceLabel: "£39",
    compareAtLabel: "£100",
    saveLabel: "Save £61",
    amount: "39.00",
    description: "Ten courses in one payment. Less than ten separate courses at the £5 offer price.",
    features: [
      "Up to 10 courses",
      "Ten courses, one payment",
      "A certificate for each finish",
      "Study online, in your own time",
      "UK bank transfer",
    ],
    highlighted: true,
  },
  {
    id: "corporate",
    name: "Organisation plan",
    priceLabel: "Free",
    compareAtLabel: "",
    saveLabel: "Free access",
    amount: "0.00",
    description: "Free organisation portal for care homes and teams — allocate seats and training.",
    features: [
      "Organisation portal included",
      "Invite staff and assign courses",
      "Progress insights for your team",
      "Certificates for people who finish",
      "No payment required",
    ],
    highlighted: false,
  },
] as const;

export type StudyPackageId = (typeof studyPackages)[number]["id"];

export const bankTransfer = {
  method: "Bank Transfer",
  paypalEmail: "hello@evenbettertraining.co.uk",
} as const;

export function packageById(id: string) {
  return studyPackages.find((item) => item.id === id) ?? studyPackages[0];
}
