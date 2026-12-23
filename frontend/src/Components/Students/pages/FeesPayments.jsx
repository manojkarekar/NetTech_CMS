
import { useState, useEffect } from "react";

import feeService from "../../../Services/feeService";

import {
  Wallet,
  IndianRupee,
  AlertCircle,
  ArrowRight,
  Download,
  RefreshCw,
  Plus,
  X,
  CheckCircle,
} from "lucide-react";

const FeesPayments = () => {
  const [feeDetails, setFeeDetails] = useState(null);
  const [payments, setPayments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [formData, setFormData] = useState({
    amount: "",
    payment_date: new Date().toISOString().split("T")[0],
    payment_method: "CASH",
    transaction_reference: "",
  });

  // FETCH STUDENT FEES
  const fetchFees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await feeService.getStudentFees();

      setFeeDetails({
        totalFees: Number(response.total_fees || 0),
        amountPaid: Number(response.amount_paid || 0),
        pendingBalance: Number(response.pending_balance || 0),
        nextInstalment: response.next_instalment,
      });

      setPayments(response.payments || []);
    } catch (err) {
      console.error("Failed to fetch student fees:", err);

      setError(
        err.message || "Failed to load student fee details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  // FORMAT CURRENCY
  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Not scheduled";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // FORM INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SUBMIT PAYMENT
  console.log("Fee Service:", feeService);
console.log("Submit Function:", typeof feeService.submitStudentPayment);

const handleSubmitPayment = async (e) => {
  e.preventDefault();

  try {
    setSubmitting(true);
    setError("");

    const response = await feeService.submitStudentPayment({
      amount: formData.amount,
      payment_date: formData.payment_date,
      payment_method: formData.payment_method,
      transaction_reference: formData.transaction_reference,
    });

    alert(response.message);

    setShowPaymentModal(false);

    setFormData({
      amount: "",
      payment_date: new Date().toISOString().split("T")[0],
      payment_method: "CASH",
      transaction_reference: "",
    });

    await fetchFees();

  } catch (error) {
    console.error("Payment submission failed:", error);

    setError(
      error.message || "Payment submission failed."
    );

  } finally {
    setSubmitting(false);
  }
};


  // DOWNLOAD RECEIPT
  const downloadReceipt = (payment) => {
    const receiptContent = `
NETTECH INDIA INSTITUTE

PAYMENT RECEIPT

Receipt Number: ${payment.receipt}
Payment Date: ${formatDate(payment.date)}
Payment Method: ${payment.method}
Amount: ${formatCurrency(payment.amount)}
Payment Status: ${payment.status}

Thank you.
    `;

    const blob = new Blob([receiptContent], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${payment.receipt}.txt`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center bg-[#f1f8f8]">
        <div className="text-center">
          <RefreshCw
            className="mx-auto mb-3 animate-spin text-[#286b7c]"
            size={30}
          />

          <p className="text-sm text-slate-500">
            Loading fee details...
          </p>
        </div>
      </div>
    );
  }

  // ERROR
  if (error && !feeDetails) {
    return (
      <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
        <div className="mx-auto max-w-[1600px] rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="mb-4 text-red-700">{error}</p>

          <button
            onClick={fetchFees}
            className="flex items-center gap-2 rounded-lg bg-[#286b7c] px-4 py-2 text-white"
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      </div>
    );
  }

  const stats = [
    {
      label: "Total Fees",
      value: formatCurrency(feeDetails.totalFees),
      icon: Wallet,
      color: "text-cyan-700",
      bg: "bg-cyan-50",
    },
    {
      label: "Amount Paid",
      value: formatCurrency(feeDetails.amountPaid),
      icon: IndianRupee,
      color: "text-emerald-700",
      bg: "bg-emerald-50",
    },
    {
      label: "Pending Balance",
      value: formatCurrency(feeDetails.pendingBalance),
      icon: AlertCircle,
      color: "text-amber-700",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f1f8f8] p-5 sm:p-7">
      <div className="mx-auto max-w-[1600px]">

        {/* HEADER */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Fees & Payments
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Review your fee balance and payment history.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchFees}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#286b7c] hover:bg-cyan-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <button
              onClick={() => {
                setError("");
                setSuccess("");
                setShowPaymentModal(true);
              }}
              disabled={feeDetails.pendingBalance <= 0}
              className="flex items-center gap-2 rounded-lg bg-[#286b7c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#205968] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />
              Add Payment
            </button>
          </div>
        </div>

        {/* SUCCESS */}
        {success && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <CheckCircle size={20} />
            {success}
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* FEE STATISTICS */}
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

        {/* NEXT INSTALLMENT */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Next Instalment
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {formatCurrency(feeDetails.pendingBalance)} pending
              {feeDetails.nextInstalment
                ? ` · Due on ${formatDate(feeDetails.nextInstalment)}`
                : " · No due date scheduled"}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              alert("Please contact the institute for payment details.")
            }
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-[#286b7c] transition hover:bg-cyan-50"
          >
            Payment Information
            <ArrowRight size={17} />
          </button>
        </div>

        {/* PAYMENT HISTORY */}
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
                    "Payment Date",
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
                {payments.length > 0 ? (
                  payments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="border-t border-slate-200 transition hover:bg-slate-50"
                    >
                      <td className="px-5 py-4 text-sm font-semibold text-slate-800">
                        {payment.receipt}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-700">
                        {formatDate(payment.date)}
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-700">
                        {payment.method.replace("_", " ")}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-800">
                        {formatCurrency(payment.amount)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            payment.status === "PAID"
                              ? "bg-emerald-50 text-emerald-700"
                              : payment.status === "PENDING"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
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
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="py-12 text-center text-sm text-slate-500"
                    >
                      No payment history found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ADD PAYMENT MODAL */}
        {showPaymentModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

    {/* MODAL CONTAINER */}
    <div className="relative flex w-full max-w-lg flex-col rounded-xl bg-white shadow-2xl
                    max-h-[90vh] overflow-hidden">

      {/* MODAL HEADER */}
      <div className="flex shrink-0 items-center justify-between border-b border-slate-200 p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Add Payment
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Submit your payment for institute verification.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPaymentModal(false)}
          disabled={submitting}
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
        >
          <X size={20} />
        </button>
      </div>

      {/* SCROLLABLE FORM */}
      <form
        onSubmit={handleSubmitPayment}
        className="flex-1 overflow-y-auto p-5"
      >

        {/* REMAINING BALANCE */}
        <div className="mb-5 rounded-lg bg-cyan-50 p-4">
          <p className="text-sm text-slate-500">
            Remaining Fee Balance
          </p>

          <h3 className="mt-1 text-2xl font-bold text-[#286b7c]">
            {formatCurrency(feeDetails.pendingBalance)}
          </h3>
        </div>

        {/* PAYMENT AMOUNT */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Payment Amount
          </label>

          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            min="0.01"
            max={feeDetails.pendingBalance}
            step="0.01"
            required
            placeholder="Enter payment amount"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#286b7c]"
          />
        </div>

        {/* PAYMENT DATE */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Payment Date
          </label>

          <input
            type="date"
            name="payment_date"
            value={formData.payment_date}
            max={new Date().toISOString().split("T")[0]}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#286b7c]"
          />
        </div>

        {/* PAYMENT METHOD */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Payment Method
          </label>

          <select
            name="payment_method"
            value={formData.payment_method}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#286b7c]"
          >
            <option value="CASH">Cash</option>
            <option value="UPI">UPI</option>
            <option value="BANK_TRANSFER">Bank Transfer</option>
            <option value="CARD">Card</option>
            <option value="ONLINE">Online</option>
          </select>
        </div>

        {/* TRANSACTION REFERENCE */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Transaction Reference (Optional)
          </label>

          <input
            type="text"
            name="transaction_reference"
            value={formData.transaction_reference}
            onChange={handleChange}
            placeholder="Enter transaction ID"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#286b7c]"
          />
        </div>

        {/* NOTICE */}
        <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-700">
          Your submission will remain pending until the institute verifies the payment. It will not immediately reduce your official fee balance.
        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setShowPaymentModal(false)}
            disabled={submitting}
            className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-[#286b7c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#205968] disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Payment"}
          </button>
        </div>

      </form>
    </div>
  </div>
)}

        {/* FOOTER */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
          <p>Nettech India Institute</p>
          <p>Student Portal</p>
        </footer>

      </div>
    </div>
  );
};

export default FeesPayments;
