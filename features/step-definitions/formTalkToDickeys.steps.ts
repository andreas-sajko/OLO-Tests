import { actorCalled, Wait, Check, Log, Duration } from '@serenity-js/core';
import { By, Navigate, Enter, Click, Text, Switch, PageElement, Page, Scroll, isClickable } from '@serenity-js/web';
import { Given, When, Then } from '@cucumber/cucumber';
import { Ensure, equals, includes, isPresent } from '@serenity-js/assertions';
import { FormTalkToDickeysPage } from '../../serenity/pages/FormTalkToDickeysPage';
import { testEnv } from '../../env';

Given(
  'the user is on the talk to dickeys form',
  { timeout: 30000 },
  async () => await actorCalled('User').attemptsTo(Navigate.to(`${testEnv.baseUrl}/contact/talk-to-dickeys`)),
);

When(
  'the user picks a date',
  { timeout: 50000 },
  async () =>
    await actorCalled('User').attemptsTo(
      Wait.for(Duration.ofSeconds(5)),
      Scroll.to(FormTalkToDickeysPage.dateOfVisit),
      Check.whether(FormTalkToDickeysPage.dateOfVisit, isPresent())
        .andIfSo(
          Log.the('Date of visit field is present'),
          Click.on(FormTalkToDickeysPage.dateOfVisit),
          Wait.for(Duration.ofSeconds(2)),
          Click.on(FormTalkToDickeysPage.previousMonthButton),
          Wait.for(Duration.ofSeconds(2)),
          Click.on(FormTalkToDickeysPage.pickedDate),
          Wait.for(Duration.ofSeconds(2)),
        )
        .otherwise(Log.the('Date of visit field is NOT present')),
    ),
);

When(
  'the user picks the time',
  { timeout: 30000 },
  async () =>
    await actorCalled('User').attemptsTo(
      Wait.for(Duration.ofSeconds(5)),
      Check.whether(FormTalkToDickeysPage.timeOfVisit, isPresent())
        .andIfSo(
          Log.the('time of visit field is present'),
          Click.on(FormTalkToDickeysPage.timeOfVisit),
          Wait.for(Duration.ofSeconds(1)),
          Click.on(FormTalkToDickeysPage.pickedTime),
          Wait.for(Duration.ofSeconds(2)),
        )
        .otherwise(Log.the('time of visit field is NOT present')),
    ),
);
