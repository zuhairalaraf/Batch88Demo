// src/comps/PaymentConfirmation.jsx
import React from "react";
import { Link } from "react-router-dom";

const PaymentConfirmation = () => {
  const methods = [
    {
      title: "United States (Zelle)",
      details: [
        "Email: admin@batch88.org",
        "Phone: (123) 456-7890"
      ],
    },
    {
      title: "International (PayPal)",
      details: [
        "PayPal.me/Batch88Foundation",
        "Email: payments@batch88.org"
      ],
    },
    {
      title: "Bangladesh (bKash)",
      details: [
        "Number: +8801XXXXXXXXX",
        "Account Name: Spreeha BUET 88 Foundation"
      ],
    },
    {
      title: "Wire Transfer",
      details: [
        "Bank: Global Bank of Commerce",
        "Account Name: Spreeha BUET 88 Foundation",
        "Routing/ABA: 011000015",
        "SWIFT: GLOBBDDH"
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-12 px-4">
      <h1 className="text-4xl font-bold mb-4 text-black">Almost There!</h1>
      <p className="mb-8 text-center max-w-xl text-black">
        To finalize your membership, please choose the payment method below.
        Once we receive your payment, an administrator will activate your account.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full max-w-3xl">
        {methods.map((m) => (
          <div
            key={m.title}
            className="bg-[#800000] rounded-lg shadow-md p-6 flex flex-col"
          >
            <h2 className="text-xl font-semibold mb-3 text-white">{m.title}</h2>
            <ul className="space-y-1 flex-1">
              {m.details.map((line) => (
                <li key={line} className="text-white">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Link
        to="/"
        className="mt-12 bg-[#800000] text-white py-3 px-8 rounded-lg hover:bg-[#9b0000] transition"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default PaymentConfirmation;
