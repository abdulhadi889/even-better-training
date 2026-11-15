export const studyPackages = [
  {
    id: "single",
    name: "Single course",
    priceLabel: "£49",
    amount: "49.00",
    description: "One learner. One course. Start as soon as the payment is accepted.",
    features: [
      "One course from the library",
      "Online lessons, in your own time",
      "Progress saved module by module",
      "Certificate when the course is finished",
      "Pay by UK bank transfer",
    ],
    highlighted: false,
  },
  {
    id: "bundle",
    name: "10 in 1 bundle",
    priceLabel: "£199",
    amount: "199.00",
    description: "Ten courses in one purchase for a learner who wants the wider library.",
    features: [
      "Up to 10 courses in one payment",
      "£19.90 a course instead of £49",
      "A certificate as each course is finished",
      "Online lessons, in your own time",
      "Pay by UK bank transfer",
    ],
    highlighted: true,
  },
  {
    id: "corporate",
    name: "Corporate bundle",
    priceLabel: "£790",
    amount: "790.00",
    description: "A team package for a care home or organisation.",
    features: [
      "Courses for a care home or staff group",
      "One organisation payment",
      "Access after the transfer is accepted",
      "Certificates for the people who finish",
      "Pay by UK bank transfer",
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
