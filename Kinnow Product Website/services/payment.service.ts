import Stripe from 'stripe';
import { config } from '../config/env';
import crypto from 'crypto';

const stripe = new Stripe(config.stripeSecretKey, {
  apiVersion: '2023-10-16',
});

export const paymentService = {
  // Create Stripe payment intent
  createPaymentIntent: async (amount: number, orderId: string) => {
    try {
      const paymentIntent = await stripe.paymentIntents. create({
        amount: amount * 100, // Convert to cents
        currency: 'pkr',
        metadata: { orderId },
      });

      return {
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
      };
    } catch (error) {
      throw new Error(`Payment intent creation failed: ${error}`);
    }
  },

  // Verify Stripe webhook
  verifyStripeWebhook: (
    body: any,
    signature: string
  ) => {
    try {
      return stripe.webhooks. constructEvent(
        body,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET || ''
      );
    } catch (error) {
      throw new Error(`Webhook verification failed: ${error}`);
    }
  },

  // JazzCash/EasyPaisa payment
  generateJazzCashRequest: (
    orderNumber: string,
    amount: number,
    email: string,
    phone: string
  ) => {
    const merchantID = config.jazzcashMerchantId;
    const password = process.env.JAZZCASH_PASSWORD || '';
    const returnUrl = process.env.JAZZCASH_RETURN_URL || '';

    const pp_Amount = (amount * 100).toString();
    const pp_BillReference = orderNumber;
    const pp_Description = 'Kinnow Order Payment';
    const pp_Language = 'EN';
    const pp_MerchantID = merchantID;
    const pp_NotificationURL = `${config.frontendUrl}/api/payments/jazzcash/callback`;
    const pp_ReturnURL = returnUrl;
    const pp_TxnCurrency = 'PKR';
    const pp_TxnDateTime = new Date().toISOString().slice(0, 19). replace(/-/g, ''). replace(/:/g, '');
    const pp_TxnExpiryDateTime = new Date(Date.now() + 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 19)
      .replace(/-/g, '')
      .replace(/:/g, '');
    const pp_TxnRefNo = `TXN${Date.now()}`;

    // Generate hash
    const hashString = `${merchantID}${password}${pp_Amount}${pp_BillReference}${pp_Description}${pp_Language}${pp_MerchantID}${pp_NotificationURL}${pp_ReturnURL}${pp_TxnCurrency}${pp_TxnDateTime}${pp_TxnExpiryDateTime}${pp_TxnRefNo}`;
    const pp_SecureHash = crypto
      .createHash('sha256')
      .update(hashString)
      .digest('hex')
      .toUpperCase();

    return {
      pp_Amount,
      pp_BillReference,
      pp_Description,
      pp_Language,
      pp_MerchantID,
      pp_NotificationURL,
      pp_ReturnURL,
      pp_TxnCurrency,
      pp_TxnDateTime,
      pp_TxnExpiryDateTime,
      pp_TxnRefNo,
      pp_SecureHash,
    };
  },

  // Verify JazzCash response
  verifyJazzCashResponse: (responseData: any) => {
    const merchantID = config.jazzcashMerchantId;
    const password = process.env.JAZZCASH_PASSWORD || '';

    const hashString = `${password}${responseData.pp_MerchantID}${responseData.pp_TxnRefNo}${responseData.pp_Amount}${responseData.pp_TxnStatus}`;
    const pp_SecureHash = crypto
      .createHash('sha256')
      . update(hashString)
      . digest('hex')
      .toUpperCase();

    return pp_SecureHash === responseData. pp_SecureHash;
  },
};