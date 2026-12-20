import { Component, inject } from '@angular/core';
import { I18nService, Lang } from './i18n.service';

@Component({
  selector: 'app-lang-switch',
  standalone: true,
  template: `
    <div class="lang-switch" role="group" aria-label="Language">
      @for (item of langs; track item.code) {
        <button
          type="button"
          class="lang-btn"
          [class.active]="i18n.lang() === item.code"
          [attr.aria-pressed]="i18n.lang() === item.code"
          (click)="i18n.setLang(item.code)"
        >
          {{ item.label }}
        </button>
      }
    </div>
  `,
  styles: [`
    .lang-switch {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.2rem;
      border-radius: 999px;
      background: rgba(31, 53, 77, 0.08);
      border: 1px solid rgba(31, 53, 77, 0.16);
    }
    .lang-btn {
      border: 0;
      background: transparent;
      color: #1F354D;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      cursor: pointer;
      transition: background 0.2s, color 0.2s;
    }
    .lang-btn:hover {
      background: rgba(31, 53, 77, 0.12);
    }
    .lang-btn.active {
      background: #E06D60;
      color: #F8F8F2;
    }
  `],
})
export class LangSwitch {
  readonly i18n = inject(I18nService);
  readonly langs: { code: Lang; label: string }[] = [
    { code: 'pt', label: 'PT' },
    { code: 'ro', label: 'RO' },
    { code: 'en', label: 'EN' },
  ];
}

