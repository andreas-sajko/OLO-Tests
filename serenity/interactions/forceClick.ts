import { Interaction } from '@serenity-js/core';
import { ExecuteScript, PageElement } from '@serenity-js/web';

export const ForceClick = (element: PageElement) =>
  Interaction.where(`#actor force clicks on ${element}`, async (actor) => {
    await actor.attemptsTo(
      // eslint-disable-next-line prefer-arrow-callback
      ExecuteScript.sync(function clickElement(el) {
        el.click();
      }).withArguments(element),
    );
  });
