import { By, PageElement } from '@serenity-js/web';

export class MainPage {
    static orderPickupButton = PageElement.located(By.css('button*=Pickup')).describedAs('Order Pickup button');
    static cookieAcceptButton = PageElement.located(By.id('cookieBtn')).describedAs('cookie accept button');
    static breeezyBtn = PageElement.located(By.id('iqq2h')).describedAs('breezy close button');
    static cityField = PageElement.located(By.css('input[placeholder="Search City, State or Zip Code"]')).describedAs('city input field');
    static dallasTxOption = PageElement.located(By.id('ex-list-item-0')).describedAs('Dallas, TX option');
    static orderPickupButtonLocation = PageElement.located(
        By.css("button[node='26573']")
    ).describedAs('order pickup button on location page');                  
    static item = PageElement.located(By.xpath("//div[contains(., 'Dallas - Home Office')]//button[contains(., 'Order Pickup')]"));
}