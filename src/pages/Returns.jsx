export default function Returns() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">RETURNS & EXCHANGES</h1>
      <p className="text-text-muted mt-2">Last updated: January 1, 2026</p>

      <div className="mt-10 space-y-10 text-text-muted leading-relaxed">
        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Return Window</h2>
          <p>
            SneakerCo accepts returns within 30 days of delivery. Items must be unworn, in original condition,
            and in the original box with all accessories and tags attached. We cannot accept returns on worn
            items or items without original packaging.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">How to Start a Return</h2>
          <p>
            Email returns@sneakerco.com with your order number and reason for return. We will send a prepaid
            return label within 24 hours. Pack the item securely in the original box, attach the label, and drop
            it at any UPS location. Refunds are processed within 5-7 business days of receiving the returned item.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Refunds</h2>
          <p>
            Refunds are issued to the original payment method. Credit card refunds appear within 3-5 business days
            after processing. PayPal refunds appear within 24 hours. Original shipping charges are non-refundable
            unless the return is due to our error or a defective item.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Exchanges</h2>
          <p>
            Want a different size or color? We offer free exchanges within 30 days. Email exchanges@sneakerco.com
            with your order number and what you would like instead. We will ship the new item once we receive the
            return. If the new item costs more you will be charged the difference. If it costs less we will
            refund the difference.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Defective Items</h2>
          <p>
            If you receive a defective or incorrect item contact us within 7 days at support@sneakerco.com with
            photos. We will send a replacement immediately at no cost and arrange return pickup of the defective
            item.
          </p>
        </section>

        <section>
          <h2 className="text-white font-semibold text-lg mb-3">Sale Items</h2>
          <p>
            Items purchased during flash sales (50% off or more) are final sale and cannot be returned or
            exchanged. All other sale items follow the standard return policy.
          </p>
        </section>
      </div>
    </div>
  );
}
