import { Actor, Duration, Wait, Log, Check } from '@serenity-js/core';
import { By, Enter, Click, Text, Switch, PageElement, Scroll } from '@serenity-js/web';
import { Ensure, includes, isPresent } from '@serenity-js/assertions';
import { MainPage } from '../../serenity/pages/MainPage';
import { testEnv } from '../../env';
import { ClickWhenReady } from '../../serenity/interactions/clickWhenReady';
import { ForceEnter } from '../../serenity/interactions/forceEnter';

export const completeOrderPickupFlow = (actor: Actor) =>
  actor.attemptsTo(
    Wait.until(MainPage.cityField, isPresent()),
    Enter.theValue(testEnv.city).into(MainPage.cityField),
    Wait.until(MainPage.dallasTxOption, isPresent()),
    Click.on(MainPage.dallasTxOption),
    Wait.for(Duration.ofSeconds(5)),
    Scroll.to(MainPage.orderPickupButtonLocation),
    Check.whether(MainPage.orderPickupButtonLocation, isPresent())
      .andIfSo(Log.the('Order Pickup button is present'), Click.on(MainPage.orderPickupButtonLocation))
      .otherwise(Log.the('Order Pickup button is NOT present')),
    ClickWhenReady(MainPage.firstItem, 'First item', Duration.ofSeconds(15)),
    ClickWhenReady(MainPage.addToOrderButton, 'Add to order button', Duration.ofSeconds(15)),
    ClickWhenReady(MainPage.proceeedToCartButon, 'Proceed to cart button', Duration.ofSeconds(15)),
    ClickWhenReady(MainPage.checkoutButton, 'Checkout button', Duration.ofSeconds(15)),
    Wait.until(MainPage.firstNameField, isPresent()),
    ForceEnter(testEnv.firstName, MainPage.firstNameField),
    ForceEnter(testEnv.lastName, MainPage.lastNameField),
    ForceEnter(testEnv.phone, MainPage.phoneNumberField),
    ForceEnter(testEnv.email, MainPage.emailField),
    Log.the('Contact info filled in'),
    ClickWhenReady(MainPage.payment, 'Credit/Debit Card label', Duration.ofSeconds(15)),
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
    Wait.upTo(Duration.ofSeconds(30)).until(
      PageElement.located(By.xpath("//h4[contains(text(), 'THANK YOU FOR YOUR ORDER!')]")),
      isPresent(),
    ),
    Ensure.that(
      Text.of(PageElement.located(By.xpath("//h4[contains(text(), 'THANK YOU FOR YOUR ORDER!')]"))),
      includes('THANK YOU FOR YOUR ORDER!'),
    ),
    Log.the('Order placed successfully \u2014 confirmation page loaded'),
  );
