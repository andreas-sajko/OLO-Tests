import { actorCalled, Wait, Check, Log } from '@serenity-js/core';
import { By, Navigate, Enter, Click, Text, Switch, PageElement, Page } from '@serenity-js/web';
import { Given, When, Then } from '@cucumber/cucumber';
import { Ensure, equals, includes, isPresent } from '@serenity-js/assertions';
import { LoginPage } from '../../serenity/pages/LoginPage';
import { testEnv } from '../../env';

When(
  'the user closes popups',
  { timeout: 20000 },
  async () =>
    await actorCalled('User').attemptsTo(
      // Handle cookie popup
      Wait.until(LoginPage.cookieAcceptButton, isPresent()),
      Click.on(LoginPage.cookieAcceptButton),

      // Handle Breezy iframe popup

      Check.whether(PageElement.located(By.css('iframe[title="Modal Message"]')), isPresent())
        .andIfSo(
          Wait.until(PageElement.located(By.css('iframe[title="Modal Message"]')).isVisible(), equals(true)),
          Switch.to(PageElement.located(By.css('iframe[title="Modal Message"]'))).and(
            Wait.until(LoginPage.breeezyBtn, isPresent()),
            Wait.until(LoginPage.breeezyBtn.isVisible(), equals(true)),
            Click.on(LoginPage.breeezyBtn),
          ),
        )
        .otherwise(Log.the('Iframe popup is NOT present')),
    ),
);
