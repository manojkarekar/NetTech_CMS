
// import React from "react";
import {
  Wallet,
  IndianRupee,
  AlertCircle,
  ArrowRight,
  Download,
} from "lucide-react";

const FeesPayments = () => {
  const feeDetails = {
    totalFees: 32000,
    amountPaid: 27000,
    pendingBalance: 5000,
    nextInstalment: "27 Dec 2026",
  };

  const payments = [
    {
      receipt: "NI-RC-1047",
      date: "29 Oct 2026",
      method: "UPI",
      amount: 15000,
      status: "Paid",
    },
    {
      receipt: "NI-RC-1128",
      date: "28 Nov 2026",
      method: "Bank transfer",
      amount: 12000,
      status: "Paid",
    },
  ];

  const downloadReceipt = (payment) => {
    const receiptContent = `
NETTECH INDIA INSTITUTE
THANE CAMPUS

PAYMENT RECEIPT

Receipt Number: ${payment.receipt}
Payment Date: ${payment.date}
Payment Method: ${payment.method}
Amount Paid: Rs. ${payment.amount.toLocaleString("en-IN")}
Payment Status: ${payment.status}

Student: Aarav Sharma
Student ID: NI-ST-2601

Thank you for your payment.
    `;

    const blob = new Blob([receiptContent], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${payment.receipt}.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const formatCurrency = (amount) =>
    `₹${amount.toLocaleString("en-IN")}`;

  const stats = [
    {
      label: "Total fees",
      value: formatCurrency(feeDetails.totalFees),
      icon: Wallet,
      color: "text-cyan-700",
      bg: "bg-cyan-50",
    },
    {
      label: "Amount paid",
      value: formatCurrency(feeDetails.amountPaid),
      icon: IndianRupee,
      color: "text-emerald-700",
      bg: "bg-emerald-50",
    },
    {
      label: "Pending balance",
      value: formatCurrency(feeDetails.pendingBalance),
      icon: AlertCircle,
      color: "text-amber-700",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Fees & Payments
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review your fee balance, payments and sample receipts.
          </p>
        </div>

        {/* Fee Statistics */}
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg p-2 ${item.bg}`}>
                    <Icon size={20} className={item.color} />
                  </div>

                  <p className="text-sm font-medium text-slate-500">
                    {item.label}
                  </p>
                </div>

                <h2 className="mt-3 text-3xl font-bold text-slate-800">
                  {item.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Next Instalment */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Next Instalment
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              ₹5,000 due on {feeDetails.nextInstalment}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              alert("Please contact the institute for payment details.")
            }
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-[#286b7c] transition hover:bg-cyan-50"
          >
            Payment information
            <ArrowRight size={17} />
          </button>
        </div>

        {/* Payment History */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-base font-bold text-slate-800">
            Payment History
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] border-collapse text-left">
              <thead className="bg-slate-50">
                <tr>
                  {[
                    "Receipt",
                    "Payment date",
                    "Method",
                    "Amount",
                    "Status",
                    "Download",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-sm font-semibold text-slate-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {payments.map((payment) => (
                  <tr
                    key={payment.receipt}
                    className="border-t border-slate-200 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                      {payment.receipt}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                      {payment.date}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {payment.method}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-800">
                      {formatCurrency(payment.amount)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {payment.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => downloadReceipt(payment)}
                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-[#286b7c] transition hover:bg-cyan-50"
                      >
                        <Download size={16} />
                        Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute · Thane Campus</p>
          <p>Student portal · Demo session</p>
        </footer>
      </div>
    </div>
  );
};

export default FeesPayments;
