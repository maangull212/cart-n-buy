export const metadata = { title: "Terms of Service | Cart N Buy" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 font-display text-3xl font-bold text-navy">
        Terms of Service
      </h1>
      <div className="space-y-5 text-sm leading-relaxed text-gray-600">
        <p>
          These Terms of Service govern your use of the Cart N Buy website and
          your purchase of products from Cart N Buy Ltd, a company registered
          in England &amp; Wales. By placing an order with us, you agree to
          the terms set out below.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Orders &amp; Payment
        </h2>
        <p>
          All orders are subject to acceptance and product availability.
          Prices are listed in GBP and include VAT where applicable. Payment
          is taken securely at the time of order via our encrypted checkout.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Product Information
        </h2>
        <p>
          We make every effort to ensure product descriptions, images and
          pricing are accurate. Minor variations in colour or packaging may
          occur due to supplier updates.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Liability
        </h2>
        <p>
          Cart N Buy Ltd is not liable for indirect or consequential losses
          arising from the use of products purchased, except where required by
          UK consumer law.
        </p>
        <h2 className="font-display text-lg font-semibold text-navy">
          Governing Law
        </h2>
        <p>
          These terms are governed by the laws of England &amp; Wales, and any
          disputes will be subject to the exclusive jurisdiction of the
          English courts.
        </p>
      </div>
    </div>
  );
}
