const RAZORPAY_SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

let scriptPromise = null;

/**
 * Dynamically loads the official Razorpay Checkout script once.
 * @returns {Promise<boolean>}
 */
export function loadRazorpayScript() {
  if (typeof window !== 'undefined' && window.Razorpay) {
    return Promise.resolve(true);
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = RAZORPAY_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => {
      scriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
}

/**
 * Initiates Razorpay Checkout.
 * Supports both server-verified mode (when VITE_PAYMENT_API_URL is set)
 * and static client-side mode (for GitHub Pages / localhost testing).
 */
export async function initiateRazorpayPayment({
  amountInr,
  items,
  customer,
  onSuccess,
  onFailure,
  onDismiss,
}) {
  const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
  const apiUrl = import.meta.env.VITE_PAYMENT_API_URL?.replace(/\/+$/, '');

  if (!keyId) {
    onFailure?.(
      'Razorpay Key ID is not configured. Please set VITE_RAZORPAY_KEY_ID in your .env file.'
    );
    return;
  }

  const loaded = await loadRazorpayScript();
  if (!loaded || !window.Razorpay) {
    onFailure?.(
      'Unable to load Razorpay Checkout. Please check your internet connection and try again.'
    );
    return;
  }

  const amountPaise = Math.round(amountInr * 100);
  const itemSummary = items
    .map((item) => `${item.name} (${item.weight}) × ${item.quantity}`)
    .join(', ');
  const description =
    itemSummary.length > 250 ? `${itemSummary.slice(0, 247)}...` : itemSummary;

  let orderId = undefined;

  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl}/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt: `rcpt_${Date.now()}`,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to create payment order on server.');
      }

      const data = await res.json();
      orderId = data.id || data.order_id;
    } catch (err) {
      onFailure?.(
        err?.message || 'Could not initialize payment order. Please try again.'
      );
      return;
    }
  }

  const options = {
    key: keyId,
    amount: amountPaise,
    currency: 'INR',
    name: 'RICH DELIGHT',
    description: description || 'Artisanal Dry Fruits & Heritage Gifting',
    ...(orderId ? { order_id: orderId } : {}),
    prefill: {
      name: customer.fullName,
      email: customer.email,
      contact: customer.phone,
    },
    notes: {
      address: `${customer.address}, Pincode: ${customer.pincode}`,
    },
    theme: {
      color: '#7C3F24',
    },
    modal: {
      ondismiss: () => {
        onDismiss?.();
      },
    },
    handler: async function (response) {
      if (apiUrl) {
        try {
          const verifyRes = await fetch(`${apiUrl}/verify-payment`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          if (!verifyRes.ok) {
            throw new Error('Payment verification failed.');
          }
        } catch (err) {
          onFailure?.(
            err?.message ||
              'Payment could not be verified. Please contact support with your Payment ID.'
          );
          return;
        }
      }

      onSuccess?.({
        paymentId: response.razorpay_payment_id,
        orderId: response.razorpay_order_id || null,
      });
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.on('payment.failed', function (response) {
    const reason =
      response?.error?.description ||
      response?.error?.reason ||
      'Payment failed. Please try again.';
    onFailure?.(reason);
  });

  rzp.open();
}
