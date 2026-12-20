import { Injectable, computed, signal } from '@angular/core';

export type Lang = 'en' | 'pt' | 'ro';

export interface TranslatedEvent {
  id: string;
  title: string;
  description: string;
  time: string;
  timeLabel: string;
  venue: string;
  place: string;
  mapQuery: string;
  details: string[];
}

export interface AttendanceOption {
  value: 'yes' | 'ceremony-only' | 'reception-only' | 'no';
  title: string;
  detail: string;
}

interface Dictionary {
  htmlLang: string;
  names: string;
  dateShort: string;
  dateLong: string;
  rsvpDeadline: string;
  travelNote: string;
  nav: {
    brand: string;
    rsvpCta: string;
  };
  home: {
    kicker: string;
    oneDayLeft: string;
    daysLeft: string;
    arriveOnTime: string;
    openInMaps: string;
    rsvpTitle: string;
    rsvpBody: string;
    rsvpDeadlinePrefix: string;
    rsvpButton: string;
    events: TranslatedEvent[];
  };
  rsvp: {
    back: string;
    title: string;
    introPrefix: string;
    introSuffix: string;
    nameLabel: string;
    nameHint: string;
    nameError: string;
    attendanceLegend: string;
    attendanceError: string;
    options: AttendanceOption[];
    peopleQuestion: string;
    fewerLabel: string;
    moreLabel: string;
    personSingular: string;
    personPlural: string;
    peopleNote: string;
    othersHint: string;
    personLabelPrefix: string;
    personError: string;
    dietaryLabel: string;
    dietaryOptional: string;
    dietaryHint: string;
    submittingText: string;
    submitConfirm: string;
    submitDecline: string;
    changeNote: string;
    successTitlePrefix: string;
    successDeclined: string;
    successAcceptedPrefix: string;
    successAcceptedSingular: string;
    successAcceptedPlural: string;
    successAcceptedSuffix: string;
    anotherReply: string;
    genericError: string;
  },
  invite: {
    tapToOpen: string;
    forLabel: string;
    seal: string;
    kicker: string;
    message: string;
    datePrefix: string;
    ceremonyLine: string;
    receptionLine: string;
    rsvpCta: string;
    detailsCta: string;
    closeHint: string;
  };
}

const DICTIONARY: Record<Lang, Dictionary> = {
  en: {
    htmlLang: 'en',
    names: 'Blandina & Joaquim',
    dateShort: '5 June 2027',
    dateLong: 'Saturday, 5 June 2027',
    rsvpDeadline: '',
    travelNote: '',
    nav: {
      brand: 'B & J',
      rsvpCta: 'Confirm attendance',
    },
    home: {
      kicker: "We're getting married",
      oneDayLeft: '1 day to go',
      daysLeft: '{days} days to go',
      arriveOnTime: 'Please arrive on time',
      openInMaps: 'Open in Maps',
      rsvpTitle: 'Will you join us?',
      rsvpBody: 'Let us know if you can make it.',
      rsvpDeadlinePrefix: 'Please reply by {deadline}.',
      rsvpButton: 'Confirm attendance',
      events: [
        {
          id: 'ceremony',
          title: 'Ceremony',
          description: 'Church celebration followed by a small snack',
          time: '13:00',
          timeLabel: '1:00 PM',
          venue: 'Igreja de Nossa Senhora da Saúde',
          place: 'Setúbal',
          mapQuery: 'Igreja de Nossa Senhora da Saúde, Setúbal',
          details: [],
        },
        {
          id: 'reception',
          title: 'Reception',
          description: 'Cocktail, dinner and party',
          time: '16:00',
          timeLabel: '4:00 PM',
          venue: 'Herdade de Algeruz',
          place: 'Palmela',
          mapQuery: 'Herdade de Algeruz, Palmela',
          details: [],
        },
      ],
    },
    rsvp: {
      back: 'Back to the main page',
      title: 'Will you join us?',
      introPrefix: 'Let us',
      introSuffix: ' know if you can make it. It takes less than a minute, and one person can reply for the whole family.',
      nameLabel: 'Your name',
      nameHint: 'Type your own name here. If you are replying for others, you will add them below.',
      nameError: 'Please enter your name so we know who is replying.',
      attendanceLegend: 'Will you be joining us?',
      attendanceError: 'Please choose one of the options above.',
      options: [
        { value: 'yes', title: 'Yes, I will attend', detail: 'Ceremony and reception' },
        { value: 'ceremony-only', title: 'Ceremony only', detail: 'Church in Setúbal' },
        { value: 'reception-only', title: 'Reception only', detail: 'Herdade de Algeruz, Palmela' },
        { value: 'no', title: "I won't be able to attend", detail: '' },
      ],
      peopleQuestion: 'How many people are you replying for?',
      fewerLabel: 'One person fewer',
      moreLabel: 'One person more',
      personSingular: 'person',
      personPlural: 'people',
      peopleNote:
        'Please count only the people named on your invitation, yourself included. Our invitations are for the guests we have invited, so we are not able to add extra people.',
      othersHint: 'Please add the name of everyone else you are replying for.',
      personLabelPrefix: 'Person ',
      personError: "Please enter this person's name.",
      dietaryLabel: 'Dietary needs or allergies',
      dietaryOptional: '(optional)',
      dietaryHint: 'Tell us about anything we should know, and who it applies to.',
      submittingText: 'Saving your reply...',
      submitConfirm: 'Confirm attendance',
      submitDecline: 'Send our reply',
      changeNote: 'Need to change your answer? Just submit this form again, or contact us directly.',
      successTitlePrefix: 'Thank you, ',
      successDeclined: 'We have saved your reply and will miss having you there.',
      successAcceptedPrefix: 'Your RSVP for ',
      successAcceptedSingular: 'person',
      successAcceptedPlural: 'people',
      successAcceptedSuffix: ' has been recorded. We cannot wait to celebrate with you!',
      anotherReply: 'Submit another reply',
      genericError: 'Something went wrong while saving your reply. Please try again.',
    },
    invite: {
      tapToOpen: 'Tap the envelope to open',
      forLabel: 'For',
      seal: 'B&J',
      kicker: 'With deepest affection,',
      message: 'invite you to celebrate the start of their life together, uniting in marriage on',
      datePrefix: '',
      ceremonyLine: 'Ceremony · 1:00 PM · Igreja de Nossa Senhora da Saúde, Setúbal',
      receptionLine: 'Reception · 4:00 PM · Herdade de Algeruz, Palmela',
      rsvpCta: 'Confirm attendance',
      detailsCta: 'View details & maps',
      closeHint: 'Close envelope',
    },
  },

  pt: {
    htmlLang: 'pt-PT',
    names: 'Blandina & Joaquim',
    dateShort: '5 junho 2027',
    dateLong: 'Sábado, 5 de junho de 2027',
    rsvpDeadline: '',
    travelNote: '',
    nav: {
      brand: 'B & J',
      rsvpCta: 'Confirmar presença',
    },
    home: {
      kicker: 'Vamos casar',
      oneDayLeft: 'Falta 1 dia',
      daysLeft: 'Faltam {days} dias',
      arriveOnTime: 'Agradecemos pontualidade',
      openInMaps: 'Abrir no Maps',
      rsvpTitle: 'Contamos consigo?',
      rsvpBody: 'Diga-nos se poderá estar presente.',
      rsvpDeadlinePrefix: 'Por favor, responda até {deadline}.',
      rsvpButton: 'Confirmar presença',
      events: [
        {
          id: 'ceremony',
          title: 'Cerimónia',
          description: 'Celebração na igreja seguida de um pequeno lanche',
          time: '13:00',
          timeLabel: '13h00',
          venue: 'Igreja de Nossa Senhora da Saúde',
          place: 'Setúbal',
          mapQuery: 'Igreja de Nossa Senhora da Saúde, Setúbal',
          details: [],
        },
        {
          id: 'reception',
          title: 'Receção',
          description: 'Cocktail, jantar e festa',
          time: '16:00',
          timeLabel: '16h00',
          venue: 'Herdade de Algeruz',
          place: 'Palmela',
          mapQuery: 'Herdade de Algeruz, Palmela',
          details: [],
        },
      ],
    },
    rsvp: {
      back: 'Voltar à página principal',
      title: 'Contamos consigo?',
      introPrefix: 'Informe-nos',
      introSuffix: ' se poderá comparecer. Demora menos de um minuto e uma pessoa pode responder por toda a família.',
      nameLabel: 'O seu nome',
      nameHint: 'Escreva aqui o seu nome. Se estiver a responder por outras pessoas, adicionará os nomes abaixo.',
      nameError: 'Por favor, indique o seu nome para sabermos quem está a responder.',
      attendanceLegend: 'Vai estar connosco?',
      attendanceError: 'Por favor, escolha uma das opções acima.',
      options: [
        { value: 'yes', title: 'Sim, vou', detail: 'Cerimónia e receção' },
        { value: 'ceremony-only', title: 'Apenas cerimónia', detail: 'Igreja em Setúbal' },
        { value: 'reception-only', title: 'Apenas receção', detail: 'Herdade de Algeruz, Palmela' },
        { value: 'no', title: 'Não poderei ir', detail: '' },
      ],
      peopleQuestion: 'Por quantas pessoas está a responder?',
      fewerLabel: 'Menos uma pessoa',
      moreLabel: 'Mais uma pessoa',
      personSingular: 'pessoa',
      personPlural: 'pessoas',
      peopleNote:
        'Por favor, conte apenas as pessoas mencionadas no convite, incluindo a si próprio. Os convites destinam-se às pessoas convidadas, pelo que não é possível acrescentar convidados extra.',
      othersHint: 'Por favor, indique o nome de todas as outras pessoas por quem está a responder.',
      personLabelPrefix: 'Pessoa ',
      personError: 'Por favor, indique o nome desta pessoa.',
      dietaryLabel: 'Restrições alimentares ou alergias',
      dietaryOptional: '(opcional)',
      dietaryHint: 'Partilhe connosco o que devamos ter em atenção e a quem se aplica.',
      submittingText: 'A guardar a sua resposta...',
      submitConfirm: 'Confirmar presença',
      submitDecline: 'Enviar resposta',
      changeNote: 'Precisa de alterar a sua resposta? Basta submeter este formulário novamente ou falar connosco.',
      successTitlePrefix: 'Obrigado, ',
      successDeclined: 'Guardámos a sua resposta e sentiremos a sua falta.',
      successAcceptedPrefix: 'A sua confirmação para ',
      successAcceptedSingular: 'pessoa',
      successAcceptedPlural: 'pessoas',
      successAcceptedSuffix: ' foi registada. Mal podemos esperar por celebrar consigo!',
      anotherReply: 'Enviar outra resposta',
      genericError: 'Ocorreu um erro ao guardar a sua resposta. Tente novamente.',
    },
    invite: {
      tapToOpen: 'Clique no envelope para abrir',
      forLabel: 'Para',
      seal: 'B&J',
      kicker: 'É com imenso carinho que',
      message: 'desejam celebrar consigo o início da sua vida em comum, unindo-se em matrimónio no dia',
      datePrefix: '',
      ceremonyLine: 'Cerimónia · 13h00 · Igreja de Nossa Senhora da Saúde, Setúbal',
      receptionLine: 'Receção · 16h00 · Herdade de Algeruz, Palmela',
      rsvpCta: 'Confirmar presença',
      detailsCta: 'Ver detalhes e mapas',
      closeHint: 'Fechar envelope',
    },
  },

  ro: {
    htmlLang: 'ro',
    names: 'Blandina & Joaquim',
    dateShort: '5 iunie 2027',
    dateLong: 'Sâmbătă, 5 iunie 2027',
    rsvpDeadline: '',
    travelNote: '',
    nav: {
      brand: 'B & J',
      rsvpCta: 'Confirmă prezența',
    },
    home: {
      kicker: 'Ne căsătorim',
      oneDayLeft: 'Mai este 1 zi',
      daysLeft: 'Mai sunt {days} zile',
      arriveOnTime: 'Vă rugăm să ajungeți la timp',
      openInMaps: 'Deschide în Maps',
      rsvpTitle: 'Vii alături de noi?',
      rsvpBody: 'Spune-ne dacă poți fi alături de noi.',
      rsvpDeadlinePrefix: 'Te rugăm să răspunzi până la {deadline}.',
      rsvpButton: 'Confirmă prezența',
      events: [
        {
          id: 'ceremony',
          title: 'Cununia religioasă',
          description: 'Slujba la biserică urmată de o gustare',
          time: '13:00',
          timeLabel: '13:00',
          venue: 'Igreja de Nossa Senhora da Saúde',
          place: 'Setúbal',
          mapQuery: 'Igreja de Nossa Senhora da Saúde, Setúbal',
          details: [],
        },
        {
          id: 'reception',
          title: 'Recepția',
          description: 'Cocktail, cină și petrecere',
          time: '16:00',
          timeLabel: '16:00',
          venue: 'Herdade de Algeruz',
          place: 'Palmela',
          mapQuery: 'Herdade de Algeruz, Palmela',
          details: [],
        },
      ],
    },
    rsvp: {
      back: 'Înapoi la pagina principală',
      title: 'Vii alături de noi?',
      introPrefix: 'Spune-ne',
      introSuffix: ' dacă poți participa. Durează mai puțin de un minut, iar o singură persoană poate răspunde pentru întreaga familie.',
      nameLabel: 'Numele tău',
      nameHint: 'Scrie aici numele tău. Dacă răspunzi și pentru alte persoane, le vei adăuga mai jos.',
      nameError: 'Te rugăm să introduci numele tău pentru a ști cine răspunde.',
      attendanceLegend: 'Vei fi alături de noi?',
      attendanceError: 'Te rugăm să alegi una dintre opțiunile de mai sus.',
      options: [
        { value: 'yes', title: 'Da, particip', detail: 'Cununia și recepția' },
        { value: 'ceremony-only', title: 'Doar la cununie', detail: 'Biserica din Setúbal' },
        { value: 'reception-only', title: 'Doar la recepție', detail: 'Herdade de Algeruz, Palmela' },
        { value: 'no', title: 'Nu pot participa', detail: '' },
      ],
      peopleQuestion: 'Pentru câte persoane răspunzi?',
      fewerLabel: 'Cu o persoană mai puțin',
      moreLabel: 'Cu o persoană mai mult',
      personSingular: 'persoană',
      personPlural: 'persoane',
      peopleNote:
        'Te rugăm să numeri doar persoanele trecute pe invitație, inclusiv pe tine. Invitațiile sunt nominale și nu putem adăuga persoane în plus.',
      othersHint: 'Te rugăm să adaugi numele fiecărei alte persoane pentru care răspunzi.',
      personLabelPrefix: 'Persoana ',
      personError: 'Te rugăm să introduci numele acestei persoane.',
      dietaryLabel: 'Preferințe alimentare sau alergii',
      dietaryOptional: '(opțional)',
      dietaryHint: 'Spune-ne dacă trebuie să știm ceva și cui i se aplică.',
      submittingText: 'Se salvează răspunsul...',
      submitConfirm: 'Confirmă prezența',
      submitDecline: 'Trimite răspunsul',
      changeNote: 'Trebuie să îți schimbi răspunsul? Trimite formularul din nou sau contactează-ne direct.',
      successTitlePrefix: 'Mulțumim, ',
      successDeclined: 'Am salvat răspunsul tău și ne va părea rău să nu fii alături de noi.',
      successAcceptedPrefix: 'Confirmarea ta pentru ',
      successAcceptedSingular: 'persoană',
      successAcceptedPlural: 'persoane',
      successAcceptedSuffix: ' a fost înregistrată. Abia așteptăm să sărbătorim împreună!',
      anotherReply: 'Trimite un alt răspuns',
      genericError: 'A apărut o eroare la salvarea răspunsului. Te rugăm să încerci din nou.',
    },
    invite: {
      tapToOpen: 'Atinge plicul pentru a deschide',
      forLabel: 'Pentru',
      seal: 'B&J',
      kicker: 'Cu nespusă dragoste',
      message: 'își doresc să sărbătorească alături de voi începutul vieții lor împreună, unindu-și destinele pe',
      datePrefix: '',
      ceremonyLine: 'Cununia · 13:00 · Igreja de Nossa Senhora da Saúde, Setúbal',
      receptionLine: 'Recepția · 16:00 · Herdade de Algeruz, Palmela',
      rsvpCta: 'Confirmă prezența',
      detailsCta: 'Vezi detalii și hărți',
      closeHint: 'Închide plicul',
    },
  },
};

const STORAGE_KEY = 'bj_wedding_lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(this.detectInitialLang());
  readonly dict = computed(() => DICTIONARY[this.lang()]);

  constructor() {
    this.syncDocumentLang(this.lang());
  }

  setLang(next: Lang): void {
    this.lang.set(next);
    this.syncDocumentLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  }

  private detectInitialLang(): Lang {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get('lang')?.toLowerCase();
      if (queryLang === 'pt' || queryLang === 'ro' || queryLang === 'en') {
        return queryLang;
      }

      const saved = localStorage.getItem(STORAGE_KEY)?.toLowerCase();
      if (saved === 'pt' || saved === 'ro' || saved === 'en') {
        return saved;
      }

      const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
      for (const raw of browserLangs) {
        const code = raw?.toLowerCase() ?? '';
        if (code.startsWith('pt')) return 'pt';
        if (code.startsWith('ro')) return 'ro';
        if (code.startsWith('en')) return 'en';
      }
    } catch {
      // Fallback to Portuguese
    }
    return 'pt';
  }

  private syncDocumentLang(lang: Lang): void {
    try {
      document.documentElement.lang = DICTIONARY[lang].htmlLang;
    } catch {
      // Ignore outside browser
    }
  }
}
