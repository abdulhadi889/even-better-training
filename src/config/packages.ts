export const studyPackages = [
  {
    id: "single",
    name: "Single course",
    priceLabel: "£1",
    compareAtLabel: "£5",
    saveLabel: "80% off",
    amount: "1.00",
    description: "One course for one learner. Ideal if you only need a single module.",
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
    priceLabel: "£59",
    compareAtLabel: "£199",
    saveLabel: "Save £140",
    amount: "59.00",
    description: "Ten courses in one payment — the best value for a wider learning plan.",
    features: [
      "Up to 10 courses",
      "About £5.90 a course",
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
    compareAtLabel: "£99",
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

export const exampleBank = {
  accountName: "Even Better Services LTD",
  sortCode: "04-00-04",
  accountNumber: "12345678",
  bank: "Example UK account",
} as const;

export function packageById(id: string) {
  return studyPackages.find((item) => item.id === id) ?? studyPackages[0];
}
