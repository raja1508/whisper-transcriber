// "Copy" helper. expo-clipboard needs a native rebuild, so for now this opens the
// system share sheet (which has a "Copy" action). When you rebuild later, swap to:
//   import * as Clipboard from 'expo-clipboard';
//   export const copyText = (t: string) => Clipboard.setStringAsync(t);
import { Share } from 'react-native';

export async function copyText(text: string) {
  try {
    await Share.share({ message: text });
  } catch {
    // user dismissed or share unavailable
  }
}