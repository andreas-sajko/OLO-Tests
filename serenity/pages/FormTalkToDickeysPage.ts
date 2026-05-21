import { By, PageElement } from '@serenity-js/web';

export class FormTalkToDickeysPage {
  static dateOfVisit = PageElement.located(By.id('dateOfVisit')).describedAs('date of visit field');

  static pickedDate = PageElement.located(
    By.xpath('//div[contains(@class, "react-datepicker__day") and text()="12" and not(@aria-disabled="true")]'),
  );

  static previousMonthButton = PageElement.located(By.css('button[aria-label="Previous Month"]')).describedAs(
    'previous month button',
  );

  static timeOfVisit = PageElement.located(By.id('timeOfVisit')).describedAs('time of visit field');

  static pickedTime = PageElement.located(By.id('time-react-select-2-option-0-10:00 AM')).describedAs(
    'picked time option',
  );
}
