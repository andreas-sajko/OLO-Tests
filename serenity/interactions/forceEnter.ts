import { Interaction } from '@serenity-js/core';
import { ExecuteScript, PageElement } from '@serenity-js/web';

export const ForceEnter = (value: string, element: PageElement) =>
  Interaction.where(`#actor enters "${value}" into ${element}`, async (actor) => {
    await actor.attemptsTo(
      ExecuteScript.sync((el, val) => {
        const nativeSetter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value',
        ).set;
        nativeSetter.call(el, val);
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }).withArguments(element, value),
    );
  });
