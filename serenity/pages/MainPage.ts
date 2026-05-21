import { By, PageElement } from '@serenity-js/web';

export class MainPage {
  static orderPickupButton = PageElement.located(By.xpath('//a[text()="ORDER PICKUP"]')).describedAs(
    'Order Pickup button',
  );

  static cookieAcceptButton = PageElement.located(By.id('cookieBtn')).describedAs('cookie accept button');

  static breeezyBtn = PageElement.located(By.id('iqq2h')).describedAs('breezy close button');

  static cityField = PageElement.located(By.css('input[placeholder="Search City, State or Zip Code"]')).describedAs(
    'city input field',
  );

  static dallasTxOption = PageElement.located(By.id('ex-list-item-0')).describedAs('Dallas, TX option');

  static orderPickupButtonLocation = PageElement.located(
    By.xpath('//*[@id="578-SGFuZG9mZjoyOjk5OTktMTItMzEgMjM6NTk6NTkuMDAwMDAw"]'),
  ).describedAs('order pickup button on location page');

  static firstItem = PageElement.located(By.xpath('(//div[@role="button"])[1]')).describedAs(
    'First div with role button',
  );

  static addToOrderButton = PageElement.located(By.xpath('//button[contains(., "Add to order")]')).describedAs(
    'Add to order button',
  );

  static proceeedToCartButon = PageElement.located(
    By.xpath('//*[@role="button"][contains(., "Proceed to cart")]'),
  ).describedAs('Proceed to cart button');

  static checkoutButton = PageElement.located(By.xpath('//button[contains(., "Checkout")]')).describedAs(
    'Checkout button',
  );

  static firstNameField = PageElement.located(By.id('firstName')).describedAs('First name field');

  static lastNameField = PageElement.located(By.id('lastName')).describedAs('Last name field');

  static emailField = PageElement.located(By.id('email')).describedAs('Email field');

  static phoneNumberField = PageElement.located(By.id('phone')).describedAs('Phone number field');

  static payment = PageElement.located(By.xpath('//span[contains(., "Credit/Debit Card")]')).describedAs(
    'Payment header',
  );

  static zipCodeField = PageElement.located(By.id('zip')).describedAs('Zip code field');

  static payButton = PageElement.located(By.xpath('//button[contains(., "Buy With Credit Card")]')).describedAs(
    'Pay button',
  );

  static skipButton = PageElement.located(By.xpath('//button[contains(., "Skip")]')).describedAs('Skip button');
}
