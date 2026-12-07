import type {Locale} from './i18n';
export function confirmationMail(locale: Locale, url: string) {
  return locale === 'en' ? {
    subject: 'Confirm your email · VIIHOUSE',
    text: `Confirm that you requested information from VIIHOUSE by opening this link and pressing Confirm:\n\n${url}\n\nThis link expires in 24 hours. If you did not request this, ignore this message. We will not subscribe you without your confirmation.`,
  } : {
    subject: 'Confirma tu correo · VIIHOUSE',
    text: `Confirma que solicitaste información de VIIHOUSE abriendo este enlace y pulsando Confirmar:\n\n${url}\n\nCaduca en 24 horas. Si no lo solicitaste, ignora este mensaje. No te suscribiremos sin tu confirmación.`,
  };
}
