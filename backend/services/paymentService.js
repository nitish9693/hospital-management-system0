const stripe = require('stripe')(process.env.STRIPE_SECRET);

async function createPaymentIntent(amount, currency = 'usd') {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // in cents
      currency,
      payment_method_types: ['card']
    });
    return paymentIntent;
  } catch (err) {
    console.error('Payment Error:', err);
    throw err;
  }
}

module.exports = {
  createPaymentIntent
};
