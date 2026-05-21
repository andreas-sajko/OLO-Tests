import { actorCalled, Wait } from '@serenity-js/core';
import { By, Navigate, Enter, Click, Text, Switch, PageElement, Page } from '@serenity-js/web';
import { Given, When, Then } from '@cucumber/cucumber';
import { Ensure, equals, includes, isPresent } from '@serenity-js/assertions';
import { LoginPage } from '../../serenity/pages/LoginPage';
import { testEnv } from '../../env';

Given(
  'the user is on the login page',
  { timeout: 30000 },
  async () => await actorCalled('User').attemptsTo(Navigate.to(`${testEnv.baseUrl}/login`)),
);

When(
  'the user enters a valid email and password',
  async () =>
    await actorCalled('User').attemptsTo(
      Wait.until(LoginPage.emailField, isPresent()),
      Wait.until(LoginPage.passwordField, isPresent()),
      Enter.theValue(testEnv.email).into(LoginPage.emailField),
      Enter.theValue(testEnv.password).into(LoginPage.passwordField),
    ),
);

When(
  'the user clicks the login button',
  async () =>
    await actorCalled('User').attemptsTo(
      Wait.until(LoginPage.loginButton, isPresent()),
      Click.on(LoginPage.loginButton),
    ),
);

Then(
  'the user is redirected to the homepage',
  { timeout: 20000 },
  async () =>
    await actorCalled('User').attemptsTo(
      Wait.until(PageElement.located(By.css('header')), isPresent()),
      Ensure.that(Page.current().url(), equals(new URL(testEnv.baseUrl))),
    ),
);
