import { actorCalled, Wait, Check, Log, Duration } from '@serenity-js/core';
import { By, Navigate, Enter, Click,Text, Switch, PageElement, Page, Scroll, } from '@serenity-js/web';
import { Given, When, Then } from '@cucumber/cucumber';
import { Ensure, equals, includes, isPresent} from '@serenity-js/assertions';
import { MainPage } from '../../serenity/pages/MainPage';
import { testEnv } from '../../env';



Given('the user is on the main page',{timeout: 30000}, async () =>
    await actorCalled('User').attemptsTo(
        Navigate.to(`${testEnv.baseUrl}`)
    )
);


When('the user clicks order pickup button', async () =>
    await actorCalled('User').attemptsTo(
        Wait.until(MainPage.orderPickupButton, isPresent()),
        Click.on(MainPage.orderPickupButton)
    )
);

Then('the user is redirected to the everyday page', { timeout: 20000 },async () =>
    await actorCalled('User').attemptsTo(
        Wait.until(PageElement.located(By.css('header')), isPresent()),
        Ensure.that(Page.current().url(), equals(new URL(`${testEnv.baseUrl}/quote/everyday?type=carryout`)))
    )
);

When('the user enters city', async () =>
    await actorCalled('User').attemptsTo(
        Wait.until(MainPage.cityField, isPresent()),
        Enter.theValue(testEnv.city).into(MainPage.cityField)
    )
);

When('the user picks a city', async () =>
    await actorCalled('User').attemptsTo(
        Wait.until(MainPage.dallasTxOption, isPresent()),
        Click.on(MainPage.dallasTxOption)
    )
);

When('the user clicks order pickup', { timeout: 20000 }, async () =>
    await actorCalled('User').attemptsTo(
        Wait.for(Duration.ofSeconds(5)),
        Check.whether(MainPage.orderPickupButtonLocation, isPresent())
        .andIfSo(
            Log.the('Order Pickup button is present'),
            Log.the(MainPage.orderPickupButtonLocation.attribute('aria-label')),
            Wait.for(Duration.ofSeconds(5)),
            Click.on(MainPage.orderPickupButtonLocation)
        )
        .otherwise(
            Log.the('Order Pickup button is NOT present')
        )
    )
);

When ('the user clicks item', { timeout: 20000 }, async () =>
    await actorCalled('User').attemptsTo(
        Wait.for(Duration.ofSeconds(5)),
        Check.whether(MainPage.item, isPresent())
        .andIfSo(
            Log.the('Item is present'),
            Scroll.to(MainPage.item),
            Click.on(MainPage.item)
        )
        .otherwise(
            Log.the('Item is NOT present')
        )
    )
);
