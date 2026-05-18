import { companyData } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

export const GENERAL_INFO = [
  {
    label: "Αριθμός ΓΕΜΗ",
    value: companyData.company.id,
  },
  {
    label: "EUID",
    value: `ELGEMI ${companyData.company.id}`,
  },
  {
    label: "Διακριτικοί Τίτλοι",
    value: companyData.titles[0].title,
  },
  {
    label: "ΑΦΜ",
    value: companyData.company.afm,
  },
  {
    label: "Διεύθυνση",
    value: companyData.company.company_address_map,
  },
];

const capital = companyData?.capital?.[0];

export const CAPITAL = [
  {
    label: "Αριθμός Μετοχών",
    value: capital?.amount ?? "-",
  },
  {
    label: "Είδος Μετοχών",
    value: capital?.descr ?? "-",
  },
  {
    label: "Αξία",
    value: formatPrice(capital?.nominal_price),
  },
];
