import { actorCalled, Wait, Log, Duration } from '@serenity-js/core';
import { By, Navigate, Enter, Click, Text, Switch, PageElement, Page } from '@serenity-js/web';
import { Given, When, Then } from '@cucumber/cucumber';
import { Ensure, equals, includes, isPresent } from '@serenity-js/assertions';
import { MainPage } from '../../serenity/pages/MainPage';
import { testEnv } from '../../env';
import { ClickWhenReady } from '../../serenity/interactions/clickWhenReady';
import { ForceEnter } from '../../serenity/interactions/forceEnter';
import { completeOrderPickupFlow } from '../support/flowHelpers';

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

When('the user enters city', { timeout: 20000 }, async () =>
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
    ClickWhenReady(MainPage.orderPickupButtonLocation, 'Order Pickup button on location', Duration.ofSeconds(15)),
  ),
);

When('the user clicks item', { timeout: 30000 }, async () =>
  actorCalled('User').attemptsTo(ClickWhenReady(MainPage.firstItem, 'First item', Duration.ofSeconds(15))),
);

When('the user clicks add to order', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    ClickWhenReady(MainPage.addToOrderButton, 'Add to order button', Duration.ofSeconds(15)),
  ),
);

When('the user clicks proceed to cart', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    ClickWhenReady(MainPage.proceeedToCartButon, 'Proceed to cart button', Duration.ofSeconds(15)),
  ),
);

When('the user clicks checkout', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(2)),
    ClickWhenReady(MainPage.checkoutButton, 'Checkout button', Duration.ofSeconds(15)),
  ),
);

When('the user fills in contact info', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.for(Duration.ofSeconds(6)),
    ForceEnter(testEnv.firstName, MainPage.firstNameField),
    ForceEnter(testEnv.lastName, MainPage.lastNameField),
    ForceEnter(testEnv.phone, MainPage.phoneNumberField),
    ForceEnter(testEnv.email, MainPage.emailField),
    Log.the('Contact info filled in'),
  ),
);

When('the user clicks payment', { timeout: 20000 }, async () =>
  actorCalled('User').attemptsTo(ClickWhenReady(MainPage.payment, 'Credit/Debit Card label', Duration.ofSeconds(15))),
);

When('the user fills in payment info', { timeout: 30000 }, async () =>
  actorCalled('User').attemptsTo(
    Wait.upTo(Duration.ofSeconds(15)).until(MainPage.zipCodeField, isPresent()),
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
    ClickWhenReady(MainPage.payButton, 'Pay button', Duration.ofSeconds(30)),
  ),
);

When('the user clicks skip', { timeout: 30000 }, async () =>
  actorCalled('User').attemptsTo(ClickWhenReady(MainPage.skipButton, 'Skip button', Duration.ofSeconds(25))),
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

When('the user completes the full pickup order', { timeout: 180000 }, async () =>
  actorCalled('User').attemptsTo(completeOrderPickupFlow(actorCalled('User'))),
);
