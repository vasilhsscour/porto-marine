// Επωνυμία, ΑΦΜ και (αν συμπληρωθεί) ΓΕΜΗ, για το footer και την πολιτική απορρήτου
import translations from '../i18n/translations.js'
import info from './info.js'

export const legalParts = (lang) =>
  [
    info.legal.name[lang],
    `${translations[lang]['footer.vat']} ${info.legal.vat}`,
    info.legal.gemi && `${translations[lang]['footer.gemi']} ${info.legal.gemi}`,
  ].filter(Boolean)
