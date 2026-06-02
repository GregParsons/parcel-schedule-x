import { createCalendar, createViewMonthGrid } from '@schedule-x/calendar';
import 'temporal-polyfill/global';

const container = document.querySelector('.calendar-container');

if (container) {
    const calendar = createCalendar({
        views: [createViewMonthGrid()],
        events: [
            {
            id: 1,
            title: 'Coffee with John',
            start: Temporal.ZonedDateTime.from('2023-12-04T10:05:00+01:00[Europe/Berlin]'),
            end: Temporal.ZonedDateTime.from('2023-12-04T10:35:00+01:00[Europe/Berlin]'),
            },
        ],
    });
 
    calendar.render(container);
}