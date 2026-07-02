export const metadata = { title: "Shipping Policy | Cart N Buy" };

export default function ShippingPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 font-display text-3xl font-bold text-navy">
        Shipping Policy
      </h1>
      <div className="space-y-5 text-sm leading-relaxed text-gray-600">
        <p>
          Cart N Buy Ltd ships to all addresses within the United Kingdom, with
          select international destinations available at checkout. All orders
          are processed within 1-2 business days, excluding weekends and bank
          holidays.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Delivery Times
        </h2>
        <ul className="ml-5 list-disc space-y-1">
          <li>Standard UK Delivery: 3-5 business days &mdash; £3.99</li>
          <li>Express UK Delivery: 1-2 business days &mdash; £7.99</li>
          <li>Free Standard Delivery on all orders over £35</li>
          <li>International Delivery: 7-14 business days &mdash; calculated at checkout</li>
        </ul>
        <h2 className="font-display text-lg font-semibold text-navy">
          Order Tracking
        </h2>
        <p>
          Once your order has been dispatched, you will receive a confirmation
          email with a tracking number. You can monitor your delivery in
          real-time via our Track Order page or the courier&apos;s own tracking
          portal.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Delayed or Missing Parcels
        </h2>
        <p>
          If your order has not arrived within the estimated delivery window,
          please contact our customer service team with your order number and
          we will investigate with the courier on your behalf.
        </p>
      </div>
    </div>
  );
}
