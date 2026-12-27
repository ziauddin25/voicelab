import { VoiceLab } from "@/components/voice-lab";
import { MAX_TEXT_CHARS } from "@/lib/config/env";
import { getTtsProviderOptions } from "@/lib/tts/provider-config";

export default function PrivateHomePage() {
  return <VoiceLab maxTextChars={MAX_TEXT_CHARS} providers={getTtsProviderOptions()} />;
}
