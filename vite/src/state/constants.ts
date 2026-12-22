import {AnyObject} from "@/types/default.ts";
import {prepareKanaSelection} from "@/helper/prepareKanaSelection.ts";

export type MODAL_KEYS =
  'view-settings'
  | 'data-settings'
  | 'introduction'
  | 'kana-selection'
  | 'delete-data'
  | 'development';

const Kanas = prepareKanaSelection()
const [KanaSelectionMap, HiraganaChars, KatakanaChars] = Kanas
export {KanaSelectionMap, HiraganaChars, KatakanaChars};

export class LocalStorageKeys {
  KQ_APPLICATION: any;
  KQ_SETTINGS: {
    firstStart: Date | null;
    defaultStartLevel: number;
    defaultEndLevel: number;
  } = {firstStart: null, defaultStartLevel: 1, defaultEndLevel: 4};
  KQ_KANA_SELECTION: AnyObject<boolean> = KanaSelectionMap;
  KQ_CHARSET_SELECTION: AnyObject<boolean> = {
    charsetHiragana: true,
    charsetKatakana: false,
    charsetRomaji: true,
    charsetKanji: false,
  };
}
