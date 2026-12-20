import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../i18n.service';
import { LangSwitch } from '../../lang-switch';

@Component({
  selector: 'app-invite',
  imports: [RouterLink, LangSwitch],
  templateUrl: './invite.html',
  styleUrl: './invite.css',
})
export class Invite {
  readonly i18n = inject(I18nService);
  readonly t = this.i18n.dict;

  readonly isOpen = signal(false);
  readonly guestName = signal(this.readGuestName());

  toggle(): void {
    this.isOpen.update((open) => !open);
  }

  private readGuestName(): string {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('to')?.trim() ?? '';
    } catch {
      return '';
    }
  }
}
