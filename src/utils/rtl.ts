import {getLanguage, Language} from "src/i18n";

/** The circle menu is positioned in board coordinates and is not mirrored for RTL yet. */
export function isRtl(): boolean {
  return getLanguage() === Language.AR;
}
