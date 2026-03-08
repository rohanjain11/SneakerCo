export default function Shipping() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">SHIPPING POLICY</h1>
      <p className="text-text-muted mt-2">Last updated: January 1, 2026</p>

      <div className="mt-10 space-y-10 text-text-muted leading-relaxed">
        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Processing Time</h2>
          <p>
            All orders are processed within 24 hours of placement Monday through Friday excluding public holidays.
            Orders placed on weekends are processed the following Monday. You will receive an email confirmation
            with tracking information once your order ships.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Domestic Shipping Options</h2>
          <p className="mb-4">
            <strong className="text-white">Standard Shipping (5-7 business days)</strong> — Free on orders over $100.
            $7.99 on orders under $100.
          </p>
          <p className="mb-4">
            <strong className="text-white">Express Shipping (2-3 business days)</strong> — $14.99 flat rate
            regardless of order size.
          </p>
          <p>
            <strong className="text-white">Overnight Shipping (next business day)</strong> — $34.99 flat rate.
            Orders must be placed before 12pm EST to qualify. Weekend delivery not available for overnight shipping.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">International Shipping</h2>
          <p className="mb-4">
            SneakerCo ships to over 50 countries worldwide. International Standard (10-14 business days) is $24.99.
            International Express (5-7 business days) is $44.99. Duties and taxes are the responsibility of the
            recipient. Import fees vary by country and are not included in our shipping fees. Please check your
            local customs regulations before ordering.
          </p>
          <p>
            Countries we currently ship to include: Canada, UK, Australia, France, Germany, Japan, South Korea,
            Netherlands, Sweden, Spain, Italy, Brazil, Mexico, and 37 more. Contact us if your country is not listed.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Order Tracking</h2>
          <p>
            Once your order ships you will receive an email with your tracking number. You can track your order
            at sneakerco.com/track or directly on the carrier website. Standard orders use USPS or UPS depending
            on your location. Express and overnight use UPS or FedEx.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Shipping Restrictions</h2>
          <p>
            We cannot ship to PO Boxes for express or overnight. Some products may have shipping restrictions due
            to brand authorization zones. This is rare but will be communicated at checkout if applicable.
          </p>
        </section>
      </div>
    </div>
  );
}
