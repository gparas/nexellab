import { companyData } from "@/lib/constants";
import { CAPITAL, GENERAL_INFO } from "./constants";

const CompanyPage = async () => {
  return (
    <main className="max-w-3xl py-32 px-16 bg-white mx-auto">
      <div className="mx-auto max-w-2xl space-y-16 sm:space-y-20 lg:mx-0 lg:max-w-none">
        <h2 className="text-2xl font-semibold">{companyData.company.name}</h2>
        <div>
          <h2 className="font-semibold">Βασικά Στοιχεία Επιχείρησης</h2>

          <dl className="mt-6 divide-y divide-gray-200 border-t-2 border-gray-200 text-sm/6">
            {GENERAL_INFO.map((info) => (
              <div key={info.label} className="py-6 sm:flex">
                <dt className="font-medium sm:w-64 sm:flex-none sm:pr-6">
                  {info.label}
                </dt>
                <dd className="mt-1 flex justify-between gap-x-6 sm:mt-0 sm:flex-auto">
                  <div>{info.value}</div>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">Οικονομικά</h2>
          <dl className="mt-6 divide-y divide-gray-200 border-t-2 border-gray-200 text-sm/6">
            {CAPITAL.map((info) => (
              <div key={info.label} className="py-6 sm:flex">
                <dt className="font-medium sm:w-64 sm:flex-none sm:pr-6">
                  {info.label}
                </dt>
                <dd className="mt-1 flex justify-between gap-x-6 sm:mt-0 sm:flex-auto">
                  <div>{info.value}</div>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-semibold text-gray-900">Ισολογισμός</h2>
          <dl className="mt-6 divide-y divide-gray-200 border-t-2 border-gray-200 text-sm/6">
            <div className="py-6 sm:flex">Δεν υπάρχουν διαθέσιμα δεδομένα</div>
          </dl>
        </div>
      </div>
    </main>
  );
};

export default CompanyPage;
