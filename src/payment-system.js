/* eslint-disable max-classes-per-file */

class Payment {


  constructor(amount, recipient) {
    this.amount = amount;
    this.recipient = recipient;
    this.status = "pending";
  }

  process() {
    this.status = "completed"
    return `Payment of $${this.amount} to ${this.recipient} completed`
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
  }

}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient);
    this.cardNumber = cardNumber;
  }

  process() {
    const baseMessage = super.process();
    const last4 = this.cardNumber.slice(-4);
    const masked = "****" + last4;
    return `${baseMessage} via Credit Card ${masked}`
  }

  getDetails() {
    const baseMessage = super.getDetails();
    const last4 = this.cardNumber.slice(-4);
    const masked = "****" + last4;
    return `${baseMessage} (Card: ${masked})`
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient);
    this.email = email;
  }

  process() {
    const baseMessage = super.process();
    return `${baseMessage} via PayPal (${this.email})`
  }

  getDetails() {
    const baseMessage = super.getDetails();
    return `${baseMessage} (PayPal: ${this.email})`
  }
}

const processPayments = (payments) => {
  let total = 0;
  payments.forEach((payment) => {
    console.log(payment.getDetails());
    console.log(payment.process());
    total += payment.amount;
  })
  return total;
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
