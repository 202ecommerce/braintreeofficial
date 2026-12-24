/**
 * since 2007 PayPal
 *
 *  NOTICE OF LICENSE
 *
 *  This source file is subject to the Academic Free License (AFL 3.0)
 *  that is bundled with this package in the file LICENSE.txt.
 *  It is also available through the world-wide-web at this URL:
 *  http://opensource.org/licenses/afl-3.0.php
 *  If you did not receive a copy of the license and are unable to
 *  obtain it through the world-wide-web, please send an email
 *  to license@prestashop.com so we can send you a copy immediately.
 *
 *  DISCLAIMER
 *
 *  Do not edit or add to this file if you wish to upgrade PrestaShop to newer
 *  versions in the future. If you wish to customize PrestaShop for your
 *  needs please refer to http://www.prestashop.com for more information.
 *
 *  @author since 2007 PayPal
 *  @author 202 ecommerce <tech@202-ecommerce.com>
 *  @copyright PayPal
 *  @license http://opensource.org/licenses/osl-3.0.php Open Software License (OSL 3.0)
 */

const OPC_PAYMENT_CONTAINER = '#opc-payment-methods';

// PS 9.2+ one page checkout (ps_onepagecheckout): there are no checkout steps in the page
const isOnePageCheckout = () => $(OPC_PAYMENT_CONTAINER).length > 0;

// Run the callback each time the payment options are displayed.
// The one page checkout replaces the whole list by ajax,
// so everything bound to it must be initialised again.
export const onPaymentOptionsReady = (callback) => {
  $(document).ready(() => {
    if (isOnePageCheckout()) {
      prestashop.on('opcPaymentMethodsUpdated', callback);
      callback();
    } else if ($('#checkout-payment-step').hasClass('js-current-step')) {
      callback();
    }
  });
};

// Let the customer submit the payment again after an error
export const unlockCheckout = () => {
  $('#payment-confirmation button').prop('disabled', false).removeClass('disabled');
  // PrestaShop flags the submitted forms and cancels their next submits
  $('.js-payment-option-form form').data('disabled', false);

  if (isOnePageCheckout()) {
    // The one page checkout stays locked once a payment form is submitted
    // and has no public method to unlock it. It only does it when the page
    // is restored from the browser cache, so simulate this event.
    window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted: true}));
  }
};
