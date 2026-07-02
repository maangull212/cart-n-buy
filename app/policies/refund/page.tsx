export const metadata = { title: "Refund Policy | Cart N Buy" };

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 font-display text-3xl font-bold text-navy">
        Refund Policy
      </h1>
      <div className="space-y-5 text-sm leading-relaxed text-gray-600">
        <p>
          We want you to be completely happy with your order. If you change
          your mind or receive an item that is faulty or not as described, you
          may return it within 30 days of delivery for a full refund or
          exchange.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Eligibility
        </h2>
        <ul className="ml-5 list-disc space-y-1">
          <li>Items must be unused and in their original packaging.</li>
          <li>Proof of purchase (order number or receipt) is required.</li>
          <li>
            Perishable goods, personal care items and gift cards are not
            eligible for return unless faulty.
          </li>
        </ul>
        <h2 className="font-display text-lg font-semibold text-navy">
          How to Request a Refund
        </h2>
        <p>
          Contact our customer service team via the Help Centre with your
          order number and reason for return. We will provide a returns
          address and, where applicable, a prepaid returns label.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Refund Timeline
        </h2>
        <p>
          Once your return is received and inspected, refunds are processed
          to your original payment method within 5-10 business days.
        </p>
      </div>
    </div>
  );
}
