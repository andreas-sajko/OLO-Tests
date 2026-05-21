import { actorCalled, Wait, Check, Log, Duration } from '@serenity-js/core';
import { By, Navigate, Enter, Click, Text, Switch, PageElement, Page, Scroll, isClickable } from '@serenity-js/web';
import { Given, When, Then } from '@cucumber/cucumber';
import { Ensure, equals, includes, isPresent } from '@serenity-js/assertions';
import { MainPage } from '../../serenity/pages/MainPage';
import { testEnv } from '../../env';
import { ForceClick } from '../../serenity/interactions/forceClick';

Given('the user is on the main page', { timeout: 30000 }, async () =>
  actorCalled('User').attemptsTo(Navigate.to(`${testEnv.baseUrl}`)),
);

When('the user clicks order pickup button', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.until(MainPage.orderPickupButton, isPresent()),
    Click.on(MainPage.orderPickupButton),
    Log.the('Clicked on Order Pickup button'),
  ),
);

Then('the user is redirected to the everyday page', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.until(PageElement.located(By.css('header')), isPresent()),
    Ensure.that(Page.current().url(), equals(new URL(`${testEnv.baseUrl}/quote/everyday?type=carryout`))),
  ),
);

When('the user enters city', async () =>
  actorCalled('User').attemptsTo(
    Wait.until(MainPage.cityField, isPresent()),
    Enter.theValue(testEnv.city).into(MainPage.cityField),
  ),
);

When('the user picks a city', async () =>
  actorCalled('User').attemptsTo(Wait.until(MainPage.dallasTxOption, isPresent()), Click.on(MainPage.dallasTxOption)),
);

When('the user clicks order pickup', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(5)),
    Scroll.to(MainPage.orderPickupButtonLocation),
    Check.whether(MainPage.orderPickupButtonLocation, isPresent())
      .andIfSo(Log.the('Order Pickup button is present'), Click.on(MainPage.orderPickupButtonLocation))
      .otherwise(Log.the('Order Pickup button is NOT present')),
  ),
);

When('the user clicks item', { timeout: 30000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(2)),
    Log.the('Looking for first item...'),
    Wait.until(MainPage.firstItem, isPresent()),
    Log.the('Item is present'),
    Scroll.to(MainPage.firstItem),
    Wait.for(Duration.ofSeconds(5)),
    ForceClick(MainPage.firstItem),
    Wait.for(Duration.ofSeconds(5)),
  ),
);

When('the user clicks add to order', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(5)),
    Wait.until(MainPage.addToOrderButton, isPresent()),
    Log.the('Add to order button is present'),
    Scroll.to(MainPage.addToOrderButton),
    Wait.for(Duration.ofSeconds(2)),
    ForceClick(MainPage.addToOrderButton),
    Wait.for(Duration.ofSeconds(5)),
  ),
);

When('the user clicks proceed to cart', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(5)),
    Wait.until(MainPage.proceeedToCartButon, isPresent()),
    Log.the('Proceed to cart button is present'),
    Scroll.to(MainPage.proceeedToCartButon),
    Wait.for(Duration.ofSeconds(2)),
    ForceClick(MainPage.proceeedToCartButon),
    Wait.for(Duration.ofSeconds(5)),
  ),
);

When('the user clicks checkout', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(5)),
    Wait.until(MainPage.checkoutButton, isPresent()),
    Log.the('Checkout button is present'),
    Scroll.to(MainPage.checkoutButton),
    Wait.for(Duration.ofSeconds(2)),
    ForceClick(MainPage.checkoutButton),
    Wait.for(Duration.ofSeconds(5)),
  ),
);

When('the user fills in contact info', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.until(MainPage.firstNameField, isPresent()),
    Enter.theValue(testEnv.firstName).into(MainPage.firstNameField),
    Enter.theValue(testEnv.lastName).into(MainPage.lastNameField),
    Enter.theValue(testEnv.phone).into(MainPage.phoneNumberField),
    Enter.theValue(testEnv.email).into(MainPage.emailField),
    Log.the('Contact info filled in'),
  ),
);

When('the user clicks payment', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(5)),
    Wait.until(MainPage.payment, isPresent()),
    Log.the('Credit/Debit Card option is present'),
    Scroll.to(MainPage.payment),
    Wait.for(Duration.ofSeconds(2)),
    ForceClick(MainPage.payment),
    Wait.for(Duration.ofSeconds(5)),
  ),
);

When('the user fills in payment info', { timeout: 30000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.until(MainPage.zipCodeField, isPresent()),
    Enter.theValue(testEnv.zip).into(MainPage.zipCodeField),

    Switch.to(PageElement.located(By.css('iframe[title="Secure card number input frame"]'))).and(
      Wait.until(PageElement.located(By.css('input:not([disabled])')), isPresent()),
      Enter.theValue(testEnv.cardNumber).into(PageElement.located(By.css('input:not([disabled])'))),
    ),

    Wait.until(PageElement.located(By.css('iframe[title="Secure expiration date input frame"]')), isPresent()),
    Switch.to(PageElement.located(By.css('iframe[title="Secure expiration date input frame"]'))).and(
      Wait.until(PageElement.located(By.css('input:not([disabled])')), isPresent()),
      Enter.theValue(testEnv.cardExpiry).into(PageElement.located(By.css('input:not([disabled])'))),
    ),

    Wait.until(PageElement.located(By.css('iframe[title="Secure CVC input frame"]')), isPresent()),
    Switch.to(PageElement.located(By.css('iframe[title="Secure CVC input frame"]'))).and(
      Wait.until(PageElement.located(By.css('input:not([disabled])')), isPresent()),
      Enter.theValue(testEnv.cardCvc).into(PageElement.located(By.css('input:not([disabled])'))),
    ),

    Log.the('Payment info filled in'),
    Scroll.to(MainPage.payButton),
    Wait.for(Duration.ofSeconds(2)),
    ForceClick(MainPage.payButton),
    Log.the('Pay button clicked'),
  ),
);

When('the user clicks skip', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(10)),
    Log.the('Looking for first item...'),
    Wait.until(MainPage.skipButton, isPresent()),
    Log.the('Item is present'),
    Scroll.to(MainPage.skipButton),
    Wait.for(Duration.ofSeconds(2)),
    ForceClick(MainPage.skipButton),
    Wait.for(Duration.ofSeconds(2)),
  ),
);

Then('the user should see the order confirmation', { timeout: 30000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.until(PageElement.located(By.xpath("//h4[contains(text(), 'THANK YOU FOR YOUR ORDER!')]")), isPresent()),
    Ensure.that(
      Text.of(PageElement.located(By.xpath("//h4[contains(text(), 'THANK YOU FOR YOUR ORDER!')]"))),
      includes('THANK YOU FOR YOUR ORDER!'),
    ),
    Log.the('Order placed successfully \u2014 confirmation page loaded'),
  ),
);
