import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../i18n.service';
import { LangSwitch } from '../../lang-switch';

@Component({
  selector: 'app-home',
  imports: [RouterLink, LangSwitch],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly i18n = inject(I18nService);
  readonly t = this.i18n.dict;

  // ---- Edit these if needed ----
  private readonly weddingDate = new Date('2027-06-05T13:00:00');
  readonly rsvpDeadline = ''; // e.g. '1 May 2027' (leave empty to hide)
  readonly travelNote = '';   // e.g. 'Transport between the church and the estate will be provided.'
  // ------------------------------

  readonly countdown = computed(() => {
    const ms = this.weddingDate.getTime() - Date.now();
    const days = Math.max(0, Math.ceil(ms / 86_400_000));
    if (days <= 0) return '';
    if (days === 1) return this.t().home.oneDayLeft;
    return this.t().home.daysLeft.replace('{days}', String(days));
  });

  arriveText(timeLabel: string): string {
    return this.t().home.arriveOnTime.replace('{timeLabel}', timeLabel);
  }

  deadlineText(deadline: string): string {
    return this.t().home.rsvpDeadlinePrefix.replace('{deadline}', deadline);
  }

  mapLink(query: string): string {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  }
}
