import {getLanguage, Language} from "src/i18n";

const ARABIC_INDIC = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

/**
 * Renders a number in Arabic-Indic digits when the interface language is Arabic.
 * Latin digits stay as they are for every other language.
 */
export function digits(value: number | string): string {
  const text = String(value);
  if (getLanguage() !== Language.AR) {
    return text;
  }
  return text.replace(/[0-9]/g, (digit) => ARABIC_INDIC[Number(digit)] ?? digit);
}
