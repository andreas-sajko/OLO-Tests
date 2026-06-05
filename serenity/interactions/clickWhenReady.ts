import { Interaction, Duration, Wait, Log } from '@serenity-js/core';
import { isPresent } from '@serenity-js/assertions';
import { PageElement } from '@serenity-js/web';
import { ForceClick } from './forceClick';

export const ClickWhenReady = (element: PageElement, description: string, timeout: Duration = Duration.ofSeconds(10)) =>
  Interaction.where(`#actor clicks ${description}`, async (actor) => {
    await actor.attemptsTo(
      Wait.upTo(timeout).until(element, isPresent()),
      Log.the(`${description} is present`),
      ForceClick(element),
    );
  });
