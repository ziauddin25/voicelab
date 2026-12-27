import type { VoiceLanguage } from "@/config/voices";

export type SarvamVoiceGender = "male" | "female";

export type SarvamVoice = {
  voiceId: string;
  label: string;
  languages: VoiceLanguage[];
  name: string;
  gender?: SarvamVoiceGender;
  style: string;
  useCase: string;
  languageLabel: string;
  previewUrl: string;
};

const SARVAM_VOICE_GENDER_OVERRIDES: Record<string, SarvamVoiceGender> = {};

const SARVAM_VOICE_ENTRIES: SarvamVoice[] = [
  {
    "voiceId": "aarti_hi_customer",
    "label": "Aarti — Customer · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Aarti",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/48a5accc84b695fe9a18771a000df78176f6aa9be2ad707e96abcb61d5389fbf/api-reference-docs/text-to-speech/voices-audio/v4/aarti_hi_customer.mp3"
  },
  {
    "voiceId": "aayan_hi_conversational",
    "label": "Aayan — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Aayan",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f623b15850cf9327a0634bef60b1bf5360eef5d27924bedc53152f12748710f3/api-reference-docs/text-to-speech/voices-audio/v4/aayan_hi_conversational.mp3"
  },
  {
    "voiceId": "aditi_en_stories",
    "label": "Aditi — Stories · English",
    "languages": [
      "bn"
    ],
    "name": "Aditi",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e371130009797c3778105cae30167d20c17e94fbea5947c08a3288d95e14d6ad/api-reference-docs/text-to-speech/voices-audio/v4/aditi_en_stories.mp3"
  },
  {
    "voiceId": "aditya_hi_conversational",
    "label": "Aditya — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Aditya",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/0d4f2b30a65aabe36118780d26c362ee476002339ab0fc4f03ae035cc609a2d9/api-reference-docs/text-to-speech/voices-audio/v4/aditya_hi_conversational.mp3"
  },
  {
    "voiceId": "aditya_hi_sales",
    "label": "Aditya — Sales · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Aditya",
    "style": "Sales",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/297520302fd00affe5ef5056b49e20da076830b82cade620a72407c06b5f3605/api-reference-docs/text-to-speech/voices-audio/v4/aditya_hi_sales.mp3"
  },
  {
    "voiceId": "advait_hi_character",
    "label": "Advait — Character · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Advait",
    "style": "Character",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b718bf38b27ee49ca907b81ed101d6d28652096bb1f008d8c58fda31e4fc9b98/api-reference-docs/text-to-speech/voices-audio/v4/advait_hi_character.mp3"
  },
  {
    "voiceId": "amelia_en_conversational",
    "label": "Amelia — Conversational · English",
    "languages": [
      "bn"
    ],
    "name": "Amelia",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/5aa996668bd69a247ad5311bc56bb4f881313d016c28cf9aac049d047525b9e0/api-reference-docs/text-to-speech/voices-audio/v4/amelia_en_conversational.mp3"
  },
  {
    "voiceId": "amit_hi_conversational",
    "label": "Amit — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Amit",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/18c57ca833368ab229984f9d5f39ff96a996cc047ebe23af7192853b9f3c8c0f/api-reference-docs/text-to-speech/voices-audio/v4/amit_hi_conversational.mp3"
  },
  {
    "voiceId": "anagha_ml_companion",
    "label": "Anagha — Companion · Malayalam",
    "languages": [
      "bn"
    ],
    "name": "Anagha",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Malayalam",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/2446c9dfda643320253b918b7c3c5c5bb7819391b95ec8744da4024905ae0b34/api-reference-docs/text-to-speech/voices-audio/v4/anagha_ml_companion.mp3"
  },
  {
    "voiceId": "anand_pa_conversation",
    "label": "Anand — Conversation · Punjabi",
    "languages": [
      "bn"
    ],
    "name": "Anand",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Punjabi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7ffd3f10bdbefb33ba812fb1b411fe5200e64eeeeabd1d932624c92cfd294b67/api-reference-docs/text-to-speech/voices-audio/v4/anand_pa_conversation.mp3"
  },
  {
    "voiceId": "anand_pa_customer",
    "label": "Anand — Customer · Punjabi",
    "languages": [
      "bn"
    ],
    "name": "Anand",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Punjabi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c984e8ebbc2f67dd287a9f69a8f36518a4065acc8c0e1a07e52393628a6d676e/api-reference-docs/text-to-speech/voices-audio/v4/anand_pa_customer.mp3"
  },
  {
    "voiceId": "anand_hi_documentary",
    "label": "Anand — Documentary · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Anand",
    "gender": "male",
    "style": "Documentary",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/01960016f74e1f0afb3c867442208531bd861cc143d3f8e8971b7563a048604e/api-reference-docs/text-to-speech/voices-audio/v4/anand_hi_documentary.mp3"
  },
  {
    "voiceId": "anand_hi_news",
    "label": "Anand — News · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Anand",
    "style": "News",
    "useCase": "News & sports",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b1bcce233d8cb3cd6125df5d51f0c48e3bf37f2490b66f0a307c917dcadcf349/api-reference-docs/text-to-speech/voices-audio/v4/anand_hi_news.mp3"
  },
  {
    "voiceId": "aparna_en_companion",
    "label": "Aparna — Companion · English",
    "languages": [
      "bn",
      "en"
    ],
    "name": "Aparna",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e708a3b40168c159d633352cf07e2de8a8bf035a4d34c59b7ee88aba9949e522/api-reference-docs/text-to-speech/voices-audio/v4/aparna_en_companion.mp3"
  },
  {
    "voiceId": "aparna_hi_customer",
    "label": "Aparna — Customer · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Aparna",
    "gender": "female",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/47f4b702ba5bcb5ca6a4171dad4883ffe175869a441deff5da42d2941173473d/api-reference-docs/text-to-speech/voices-audio/v4/aparna_hi_customer.mp3"
  },
  {
    "voiceId": "aparna_en_edtech",
    "label": "Aparna — EdTech · English",
    "languages": [
      "bn"
    ],
    "name": "Aparna",
    "gender": "female",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ae96aaca2d15c462d92c3630831d586fb762de76551aa5c5d14ee6c6f6860b4f/api-reference-docs/text-to-speech/voices-audio/v4/aparna_en_edtech.mp3"
  },
  {
    "voiceId": "aparna_hi_kyc",
    "label": "Aparna — KYC · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Aparna",
    "style": "KYC",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/1114be8b4168426415d609a0da1fab8af06367aa94ad325ccc7440c044bd6846/api-reference-docs/text-to-speech/voices-audio/v4/aparna_hi_kyc.mp3"
  },
  {
    "voiceId": "aravind_ta_ads",
    "label": "Aravind — Ads · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Aravind",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/1e3fd5b1edb2a21742cb1581ae557455ed2fec60852af0d5afcdbdf56f105356/api-reference-docs/text-to-speech/voices-audio/v4/aravind_ta_ads.mp3"
  },
  {
    "voiceId": "aravind_ta_suspense",
    "label": "Aravind — Suspense · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Aravind",
    "style": "Suspense",
    "useCase": "Narration & stories",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/dada3c6054c1922116865bc9d13454319dde3d189bad8064595b354e0b81194b/api-reference-docs/text-to-speech/voices-audio/v4/aravind_ta_suspense.mp3"
  },
  {
    "voiceId": "arnab_bn_conversation",
    "label": "Arnab — Conversation · Bengali",
    "languages": [
      "bn"
    ],
    "name": "Arnab",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Bengali",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a19e461d4af48942ad494f28b427fd13eae57d620514c9be297d6ae086e1c919/api-reference-docs/text-to-speech/voices-audio/v4/arnab_bn_conversation.mp3"
  },
  {
    "voiceId": "arun_ta_customer",
    "label": "Arun — Customer · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Arun",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/fe106e71506d89d6816af0d196e04d5b2a4a5102e928d69515e0b442a59a78c8/api-reference-docs/text-to-speech/voices-audio/v4/arun_ta_customer.mp3"
  },
  {
    "voiceId": "aryaman_hi_ads",
    "label": "Aryaman — Ads · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Aryaman",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b270c8702f44b69d70abaf02e2d70fa7a0ea37a5e6c1637295a855948c968bb0/api-reference-docs/text-to-speech/voices-audio/v4/aryaman_hi_ads.mp3"
  },
  {
    "voiceId": "ashis_or_customer",
    "label": "Ashis — Customer · Odia",
    "languages": [
      "bn"
    ],
    "name": "Ashis",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e80943fd83255a7f33182f71ab6fe61cd812d8e51b7016aec466656045917abf/api-reference-docs/text-to-speech/voices-audio/v4/ashis_or_customer.mp3"
  },
  {
    "voiceId": "ashok_hi_character",
    "label": "Ashok — Character · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ashok",
    "style": "Character",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e1d31760f02d790109c44d068d3bdf58cd910d506a8fc1a19853f8ebbdd92c1e/api-reference-docs/text-to-speech/voices-audio/v4/ashok_hi_character.mp3"
  },
  {
    "voiceId": "ashok_hi_news",
    "label": "Ashok — News · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ashok",
    "gender": "male",
    "style": "News",
    "useCase": "News & sports",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e32d96080c359568cdc87e6e4a93a14e60e178bd5f729d973f0579179412d339/api-reference-docs/text-to-speech/voices-audio/v4/ashok_hi_news.mp3"
  },
  {
    "voiceId": "ashutosh_hi_conversational",
    "label": "Ashutosh — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ashutosh",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/1265513aa1be182a28531e904951fff8d9f0d5f750a0772d7e1d6170a1dfac23/api-reference-docs/text-to-speech/voices-audio/v4/ashutosh_hi_conversational.mp3"
  },
  {
    "voiceId": "ashwin_en_sports",
    "label": "Ashwin — Sports · English",
    "languages": [
      "bn"
    ],
    "name": "Ashwin",
    "style": "Sports",
    "useCase": "News & sports",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7d93e3a9fa94bd861da95488dfc9b16a9920780b8d999f83909461b2fa5d5ab1/api-reference-docs/text-to-speech/voices-audio/v4/ashwin_en_sports.mp3"
  },
  {
    "voiceId": "ashwin_en_sports_energetic",
    "label": "Ashwin — Sports energetic · English",
    "languages": [
      "bn"
    ],
    "name": "Ashwin",
    "style": "Sports energetic",
    "useCase": "News & sports",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/8facd3bd0ad702e6cf4bed38c839eb0a3c146caf296a682dcb655c64de80522a/api-reference-docs/text-to-speech/voices-audio/v4/ashwin_en_sports_energetic.mp3"
  },
  {
    "voiceId": "barsha_or_stories",
    "label": "Barsha — Stories · Odia",
    "languages": [
      "bn"
    ],
    "name": "Barsha",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/5056112ab4ea9b3f97a87b3a6305d36c92637ffc8be6df991405820b7716636a/api-reference-docs/text-to-speech/voices-audio/v4/barsha_or_stories.mp3"
  },
  {
    "voiceId": "bhavik_gu_conversation",
    "label": "Bhavik — Conversation · Gujarati",
    "languages": [
      "bn"
    ],
    "name": "Bhavik",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Gujarati",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/727408ba3bb64265961ad5b65af78609a7e1afdf1000dfb18560e04680cd8422/api-reference-docs/text-to-speech/voices-audio/v4/bhavik_gu_conversation.mp3"
  },
  {
    "voiceId": "bimal_bn_suspense",
    "label": "Bimal — Suspense · Bengali",
    "languages": [
      "bn"
    ],
    "name": "Bimal",
    "style": "Suspense",
    "useCase": "Narration & stories",
    "languageLabel": "Bengali",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/06da9da2096e7519a61748c8fd867c883887cecf0e92895825406cf7a65b2eb5/api-reference-docs/text-to-speech/voices-audio/v4/bimal_bn_suspense.mp3"
  },
  {
    "voiceId": "bindu_te_customer",
    "label": "Bindu — Customer · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Bindu",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/549cbbae1fa4acfef6fc3264aa9937547b491d79c3acfaf696ac8f8e53a95de4/api-reference-docs/text-to-speech/voices-audio/v4/bindu_te_customer.mp3"
  },
  {
    "voiceId": "chaitra_kn_conversation",
    "label": "Chaitra — Conversation · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Chaitra",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/571f8a55388ccf9197ebac9c4506a15331ead88fb3a59ee7ba8ac640d3e3f6c2/api-reference-docs/text-to-speech/voices-audio/v4/chaitra_kn_conversation.mp3"
  },
  {
    "voiceId": "chaitra_hi_customer",
    "label": "Chaitra — Customer · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Chaitra",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/0e0eaf1f664f0ade105e83f2193d7a97d8c55fda20e01937666a2ab6368f0aae/api-reference-docs/text-to-speech/voices-audio/v4/chaitra_hi_customer.mp3"
  },
  {
    "voiceId": "chaitra_kn_narration",
    "label": "Chaitra — Narration · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Chaitra",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6b397f2af28e836cf84dc7a7d8e27a972c434ccdfc0de7de2a55b52ed1f5f61c/api-reference-docs/text-to-speech/voices-audio/v4/chaitra_kn_narration.mp3"
  },
  {
    "voiceId": "chandrika_en_stories",
    "label": "Chandrika — Stories · English",
    "languages": [
      "bn"
    ],
    "name": "Chandrika",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/20cfcf73053a40dd6318a08f1fce1340e931c117fa09ac13f8f364cabb8a1d1c/api-reference-docs/text-to-speech/voices-audio/v4/chandrika_en_stories.mp3"
  },
  {
    "voiceId": "charan_te_companion",
    "label": "Charan — Companion · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Charan",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7989a3311e66599ce54ff3d58eb3e25534e778bc57e43103f88fae5053cc19ca/api-reference-docs/text-to-speech/voices-audio/v4/charan_te_companion.mp3"
  },
  {
    "voiceId": "chetan_kn_conversation",
    "label": "Chetan — Conversation · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Chetan",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/78f98e449a3c6b8e9a69a51f6f5da23300df5db1cdcf2b7352ceb506ab2ccfb8/api-reference-docs/text-to-speech/voices-audio/v4/chetan_kn_conversation.mp3"
  },
  {
    "voiceId": "chhavi_hi_kids",
    "label": "Chhavi — Kids · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Chhavi",
    "style": "Kids",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f47cad02942c20a11a401db7f690dd651ecc663c1fa9cbae8da38903556ab4d0/api-reference-docs/text-to-speech/voices-audio/v4/chhavi_hi_kids.mp3"
  },
  {
    "voiceId": "chirag_hi_social",
    "label": "Chirag — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Chirag",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c90d253bc98fe39f1d61c27ce679fa9b114b437eee1667d1dc71cff2e3ff18d8/api-reference-docs/text-to-speech/voices-audio/v4/chirag_hi_social.mp3"
  },
  {
    "voiceId": "chiranjeevi_te_stories",
    "label": "Chiranjeevi — Stories · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Chiranjeevi",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/12aca94937d74e5bf5fef12c6903f707f24b93e896298f88edb05feed93419e2/api-reference-docs/text-to-speech/voices-audio/v4/chiranjeevi_te_stories.mp3"
  },
  {
    "voiceId": "darshan_kn_customer",
    "label": "Darshan — Customer · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Darshan",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f2c4b3ca6eeef01939848220bd543d49a5edd07bafa039bef0ea355cdf6c1e45/api-reference-docs/text-to-speech/voices-audio/v4/darshan_kn_customer.mp3"
  },
  {
    "voiceId": "debasish_or_narration",
    "label": "Debasish — Narration · Odia",
    "languages": [
      "bn"
    ],
    "name": "Debasish",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/9b8256a482e724b8b88b606307ef1b5f2d74353e3f6318d5dadd114fa019c43c/api-reference-docs/text-to-speech/voices-audio/v4/debasish_or_narration.mp3"
  },
  {
    "voiceId": "dev_en_conversational",
    "label": "Dev — Conversational · English",
    "languages": [
      "bn",
      "en"
    ],
    "name": "Dev",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c27f230ebb0eeb02a9097afae34e9c09be5ddd18cb48806e99d244c26a110594/api-reference-docs/text-to-speech/voices-audio/v4/dev_en_conversational.mp3"
  },
  {
    "voiceId": "dev_en_recovery",
    "label": "Dev — Recovery · English",
    "languages": [
      "bn"
    ],
    "name": "Dev",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/40f065a19aea73898540ec949eed3e85ed98a9268296dfc44b59e9a4a9cf0d95/api-reference-docs/text-to-speech/voices-audio/v4/dev_en_recovery.mp3"
  },
  {
    "voiceId": "deven_en_conversation",
    "label": "Deven — Conversation · English",
    "languages": [
      "bn"
    ],
    "name": "Deven",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/91ca27d22998567f27037880d16a3884c179863bd891af46a06c0e5a81554c99/api-reference-docs/text-to-speech/voices-audio/v4/deven_en_conversation.mp3"
  },
  {
    "voiceId": "girish_en_devotional",
    "label": "Girish — Devotional · English",
    "languages": [
      "bn"
    ],
    "name": "Girish",
    "style": "Devotional",
    "useCase": "Devotional",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/39777d8e7dba6035d5cbe50afc647614e6ad353cd57a007b76098b53d6ad9883/api-reference-docs/text-to-speech/voices-audio/v4/girish_en_devotional.mp3"
  },
  {
    "voiceId": "girish_hi_devotional",
    "label": "Girish — Devotional · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Girish",
    "style": "Devotional",
    "useCase": "Devotional",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6f7c481a222291c1962296264bd78339f8a8d4f99353b701a055216bf92b875a/api-reference-docs/text-to-speech/voices-audio/v4/girish_hi_devotional.mp3"
  },
  {
    "voiceId": "girish_en_documentary",
    "label": "Girish — Documentary · English",
    "languages": [
      "bn"
    ],
    "name": "Girish",
    "style": "Documentary",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/1be90ddf4202aec88ba70b8a45d2a572fc627d277d98683b379b0d8647ce1931/api-reference-docs/text-to-speech/voices-audio/v4/girish_en_documentary.mp3"
  },
  {
    "voiceId": "gokul_ta_narration",
    "label": "Gokul — Narration · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Gokul",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/47a8af86e2b1e5480cd671132f5353a4dc93e8d1b3ca35b6937dc2c9eac41045/api-reference-docs/text-to-speech/voices-audio/v4/gokul_ta_narration.mp3"
  },
  {
    "voiceId": "hamsa_kn_narration",
    "label": "Hamsa — Narration · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Hamsa",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/26a9f3a749f76e4d5c4fa2b324da0b2b2be1ab772e631cc15d2f630c91c2079a/api-reference-docs/text-to-speech/voices-audio/v4/hamsa_kn_narration.mp3"
  },
  {
    "voiceId": "harika_te_stories_dramatic",
    "label": "Harika — Stories dramatic · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Harika",
    "style": "Stories dramatic",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/676cc1f7d84e5eea9a61c1ff1794af8d3197e5028e3f4c3b493031d6870ed10c/api-reference-docs/text-to-speech/voices-audio/v4/harika_te_stories_dramatic.mp3"
  },
  {
    "voiceId": "harpreet_pa_narration",
    "label": "Harpreet — Narration · Punjabi",
    "languages": [
      "bn"
    ],
    "name": "Harpreet",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Punjabi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/340f36960aa4d5e9e27feac979fb6bb67c16a918f717a0752074bcc489e851ad/api-reference-docs/text-to-speech/voices-audio/v4/harpreet_pa_narration.mp3"
  },
  {
    "voiceId": "ilango_ta_customer",
    "label": "Ilango — Customer · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Ilango",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/240055eb8ab70baa7ff756b6598913888935bce4446bf2082704a68ff4949f6c/api-reference-docs/text-to-speech/voices-audio/v4/ilango_ta_customer.mp3"
  },
  {
    "voiceId": "ipsita_or_customer",
    "label": "Ipsita — Customer · Odia",
    "languages": [
      "bn"
    ],
    "name": "Ipsita",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/2790aad7d9d5a3508a3654c3c13b5a56dc5c58d02d450a8f410f8f29e58d4ece/api-reference-docs/text-to-speech/voices-audio/v4/ipsita_or_customer.mp3"
  },
  {
    "voiceId": "ishita_hi_ads",
    "label": "Ishita — Ads · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e2e8a3a5fae3f1d8d7cfaae7c203f6d3464b705400607a0da2a7f04fb06e0b8c/api-reference-docs/text-to-speech/voices-audio/v4/ishita_hi_ads.mp3"
  },
  {
    "voiceId": "ishita_hi_ads_informal",
    "label": "Ishita — Ads informal · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Ads informal",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/127cd260b02a4866aee485c52612cd6e81fb20b58074e04ae2296158960a1734/api-reference-docs/text-to-speech/voices-audio/v4/ishita_hi_ads_informal.mp3"
  },
  {
    "voiceId": "ishita_hi_banking",
    "label": "Ishita — Banking · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Banking",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d937f1889a8d4419d1b35c64320e8379f9344b20aaa50d599291321b025e8a1b/api-reference-docs/text-to-speech/voices-audio/v4/ishita_hi_banking.mp3"
  },
  {
    "voiceId": "ishita_enhi_companion",
    "label": "Ishita — Companion · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "gender": "female",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/230b63b390c38f38f786b174dcb4008ff4caa666d618a46d089df9dd95bb7c4a/api-reference-docs/text-to-speech/voices-audio/v4/ishita_enhi_companion.mp3"
  },
  {
    "voiceId": "ishita_mr_conversational",
    "label": "Ishita — Conversational · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/fd36b3da84e1f8b903b3dcae0eaf49bd2352b749c87074436d3b3723b5b0adfb/api-reference-docs/text-to-speech/voices-audio/v4/ishita_mr_conversational.mp3"
  },
  {
    "voiceId": "ishita_en_customer",
    "label": "Ishita — Customer · English",
    "languages": [
      "bn",
      "en"
    ],
    "name": "Ishita",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/edad0b0aabcfde9d363b366bd12b3a5e7a2ec2c0088fa9cb013bc8643cf60a0a/api-reference-docs/text-to-speech/voices-audio/v4/ishita_en_customer.mp3"
  },
  {
    "voiceId": "ishita_enhi_customer",
    "label": "Ishita — Customer · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e5c13cc994fe8ac946f4a810ed71a4c704013c950483acab7865a2b72ed5f90e/api-reference-docs/text-to-speech/voices-audio/v4/ishita_enhi_customer.mp3"
  },
  {
    "voiceId": "ishita_enhi_customer_expressive",
    "label": "Ishita — Customer expressive · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Customer expressive",
    "useCase": "Customer support & banking",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6a61adb620e18914bbe313eaad741d6a3b22d88721f3f27e9b97fe525d0e0094/api-reference-docs/text-to-speech/voices-audio/v4/ishita_enhi_customer_expressive.mp3"
  },
  {
    "voiceId": "ishita_hi_devotional",
    "label": "Ishita — Devotional · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Devotional",
    "useCase": "Devotional",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e714b985401b5f4ad56f9b1e62eee51c8313eefdf18cb3edd7a4d5e38c528c62/api-reference-docs/text-to-speech/voices-audio/v4/ishita_hi_devotional.mp3"
  },
  {
    "voiceId": "ishita_hi_edtech",
    "label": "Ishita — EdTech · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d02ee759fa88c0bfff7f9a0506278063c0659f7591cba49dbb78f275af15e70b/api-reference-docs/text-to-speech/voices-audio/v4/ishita_hi_edtech.mp3"
  },
  {
    "voiceId": "ishita_en_medical",
    "label": "Ishita — Medical · English",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Medical",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/1c0c20f4b0741773d47ccc02592d493e7a7b59e386862ff78ce1f3a29838d706/api-reference-docs/text-to-speech/voices-audio/v4/ishita_en_medical.mp3"
  },
  {
    "voiceId": "ishita_en_numbers",
    "label": "Ishita — Numbers · English",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Numbers",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/3a085d39e57c252d35b9f0e6d70247363fe885b1bad2a87934a649cb2deee0ba/api-reference-docs/text-to-speech/voices-audio/v4/ishita_en_numbers.mp3"
  },
  {
    "voiceId": "ishita_hi_numbers",
    "label": "Ishita — Numbers · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Numbers",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/98a8ffe341753b20038ee429cb5cd07d18b1abb04300785082dcf8af94af1256/api-reference-docs/text-to-speech/voices-audio/v4/ishita_hi_numbers.mp3"
  },
  {
    "voiceId": "ishita_en_social",
    "label": "Ishita — Social · English",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b16f42799682479c2ad6f365d129fcd89e9565ff2a39f614984c97da50f2c802/api-reference-docs/text-to-speech/voices-audio/v4/ishita_en_social.mp3"
  },
  {
    "voiceId": "ishita_hi_social",
    "label": "Ishita — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/cb7fc10c7f024dc2a8b7d989840510781ca7434c6ccb9c6abbffcaf4dbb0d8e5/api-reference-docs/text-to-speech/voices-audio/v4/ishita_hi_social.mp3"
  },
  {
    "voiceId": "ishita_en_stories",
    "label": "Ishita — Stories · English",
    "languages": [
      "bn"
    ],
    "name": "Ishita",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/fab588dca8d270ffdf7d314fa1c90dc60d3b82bd23012c35903888fad5c0b8a0/api-reference-docs/text-to-speech/voices-audio/v4/ishita_en_stories.mp3"
  },
  {
    "voiceId": "jaspal_pa_banking",
    "label": "Jaspal — Banking · Punjabi",
    "languages": [
      "bn"
    ],
    "name": "Jaspal",
    "style": "Banking",
    "useCase": "Customer support & banking",
    "languageLabel": "Punjabi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ad02f6e8296154d11b4ea21f6f5d2885edadf0a1f492b2bd8bcd602f83fc43e3/api-reference-docs/text-to-speech/voices-audio/v4/jaspal_pa_banking.mp3"
  },
  {
    "voiceId": "jyotirmayee_or_edtech",
    "label": "Jyotirmayee — EdTech · Odia",
    "languages": [
      "bn"
    ],
    "name": "Jyotirmayee",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/68e8d543fe20cdd40faf1ef29669b1b2c4fe248670cfff1170d2fc7f22de1302/api-reference-docs/text-to-speech/voices-audio/v4/jyotirmayee_or_edtech.mp3"
  },
  {
    "voiceId": "kabir_hi_conversational",
    "label": "Kabir — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Kabir",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/1e9987090ff01a1f764a6e67e4bec3747c8566a050bf7fe724e1c292fbb15b0b/api-reference-docs/text-to-speech/voices-audio/v4/kabir_hi_conversational.mp3"
  },
  {
    "voiceId": "kalpit_en_edtech",
    "label": "Kalpit — EdTech · English",
    "languages": [
      "bn"
    ],
    "name": "Kalpit",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/fbdb82f4a1ac054a8cc0f96f1f3c89084e89b5e62e045d0868c58048c07b0ab7/api-reference-docs/text-to-speech/voices-audio/v4/kalpit_en_edtech.mp3"
  },
  {
    "voiceId": "kavitha_te_conversation",
    "label": "Kavitha — Conversation · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Kavitha",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/158b170b7b6040c2c1a6f224b313437d24967c38f919c1b06f41f74e9169d5ba/api-reference-docs/text-to-speech/voices-audio/v4/kavitha_te_conversation.mp3"
  },
  {
    "voiceId": "kavitha_te_narration",
    "label": "Kavitha — Narration · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Kavitha",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/31240727eb5615aaf1c55fa1c229cfc124adfd194616f2b6956eefe5aa5fcbef/api-reference-docs/text-to-speech/voices-audio/v4/kavitha_te_narration.mp3"
  },
  {
    "voiceId": "kavya_hi_conversational",
    "label": "Kavya — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Kavya",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/02685a8282c98c6b670dbf63844f664bb3b1d6e0807e3424644db39e3c23b7e1/api-reference-docs/text-to-speech/voices-audio/v4/kavya_hi_conversational.mp3"
  },
  {
    "voiceId": "kunal_hi_kids",
    "label": "Kunal — Kids · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Kunal",
    "style": "Kids",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7982e2e2a7f2fb322a283a901a536890fd6e4665c46f8264ca6428ff4b9cb14d/api-reference-docs/text-to-speech/voices-audio/v4/kunal_hi_kids.mp3"
  },
  {
    "voiceId": "lavanya_te_narration",
    "label": "Lavanya — Narration · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Lavanya",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ee48c6140306c79cc742052c7b14bbcbd352343ead27bd93f2853ebd02b39dc1/api-reference-docs/text-to-speech/voices-audio/v4/lavanya_te_narration.mp3"
  },
  {
    "voiceId": "mahesh_hi_documentary",
    "label": "Mahesh — Documentary · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Mahesh",
    "style": "Documentary",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/40ded6f4e38025e05b0fb7e9c17aadbed703aa444282bd2abd61a00f7abbeb6c/api-reference-docs/text-to-speech/voices-audio/v4/mahesh_hi_documentary.mp3"
  },
  {
    "voiceId": "manan_hi_conversational",
    "label": "Manan — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Manan",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/85c9165750143e9e8a56ba805f976dee342a70a7eddfe49c9d14a0cc64d4128a/api-reference-docs/text-to-speech/voices-audio/v4/manan_hi_conversational.mp3"
  },
  {
    "voiceId": "manas_or_customer",
    "label": "Manas — Customer · Odia",
    "languages": [
      "bn"
    ],
    "name": "Manas",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/118378e8874a23b7834c888d16f0719fede9389ddd7a4d521d9c3f0d1b3b6c0e/api-reference-docs/text-to-speech/voices-audio/v4/manas_or_customer.mp3"
  },
  {
    "voiceId": "mani_hi_conversational",
    "label": "Mani — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Mani",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/bc09735143f876fffe432ab12a188c0a6c772280caf89e0bb02d5a2b1cdb92f5/api-reference-docs/text-to-speech/voices-audio/v4/mani_hi_conversational.mp3"
  },
  {
    "voiceId": "mani_hi_devotional",
    "label": "Mani — Devotional · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Mani",
    "style": "Devotional",
    "useCase": "Devotional",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/132f0f6479a68c8407762bf80598320420523cd23d28f552c40022adf4a3fdea/api-reference-docs/text-to-speech/voices-audio/v4/mani_hi_devotional.mp3"
  },
  {
    "voiceId": "manjunath_kn_ivr",
    "label": "Manjunath — IVR · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Manjunath",
    "style": "IVR",
    "useCase": "Customer support & banking",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/9f503c34c5bd6e7d3fae7f388fcb40a929e718bca5732d13055b2a38e6db6569/api-reference-docs/text-to-speech/voices-audio/v4/manjunath_kn_ivr.mp3"
  },
  {
    "voiceId": "meenakshi_ta_narration",
    "label": "Meenakshi — Narration · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Meenakshi",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d011f569a71f9a3a76c54cf928f434d282a9db65eb978a71ab08ffd3a30b70e8/api-reference-docs/text-to-speech/voices-audio/v4/meenakshi_ta_narration.mp3"
  },
  {
    "voiceId": "midhun_ml_companion",
    "label": "Midhun — Companion · Malayalam",
    "languages": [
      "bn"
    ],
    "name": "Midhun",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Malayalam",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/aa19372845be37f87dff33777ec2dfc6e1d5e23199e869d39f68dcef22350275/api-reference-docs/text-to-speech/voices-audio/v4/midhun_ml_companion.mp3"
  },
  {
    "voiceId": "mohit_hi_conversational",
    "label": "Mohit — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Mohit",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c2929531fe3dd1b4db7ad2bdc13dadcc191fd009b64e9d633549c0edcf2cb111/api-reference-docs/text-to-speech/voices-audio/v4/mohit_hi_conversational.mp3"
  },
  {
    "voiceId": "mounika_te_narration",
    "label": "Mounika — Narration · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Mounika",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/0e96fff40bc69c13194b071860c43889bbf629d78f0c5f2eb45f74e5e153ca00/api-reference-docs/text-to-speech/voices-audio/v4/mounika_te_narration.mp3"
  },
  {
    "voiceId": "mrunal_mr_narration",
    "label": "Mrunal — Narration · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Mrunal",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/0b32f26bc8b6eacc3dba516baffcea65b2e54d13bb8701ae66e4b01a985191fb/api-reference-docs/text-to-speech/voices-audio/v4/mrunal_mr_narration.mp3"
  },
  {
    "voiceId": "mukul_hi_ads",
    "label": "Mukul — Ads · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Mukul",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/bb6b355e694a4b3bb974f7f89fe86b150bda0283bc1e8ef6a47e25352c1a27ab/api-reference-docs/text-to-speech/voices-audio/v4/mukul_hi_ads.mp3"
  },
  {
    "voiceId": "mukul_mr_stories",
    "label": "Mukul — Stories · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Mukul",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b6aef50c21860d0b31f884b89862a490e92dba8efe91805469031a8bfff17769/api-reference-docs/text-to-speech/voices-audio/v4/mukul_mr_stories.mp3"
  },
  {
    "voiceId": "mukul_hi_suspense",
    "label": "Mukul — Suspense · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Mukul",
    "style": "Suspense",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/323b58e3886a89737c9401a233fbe245bf31159f442a92ac9605289953a9751b/api-reference-docs/text-to-speech/voices-audio/v4/mukul_hi_suspense.mp3"
  },
  {
    "voiceId": "nachiket_en_ads",
    "label": "Nachiket — Ads · English",
    "languages": [
      "bn"
    ],
    "name": "Nachiket",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/350a8d0650097adb5dd0fb3e70d5b58b12fe1d56ef10899dfddb4674b8325637/api-reference-docs/text-to-speech/voices-audio/v4/nachiket_en_ads.mp3"
  },
  {
    "voiceId": "nachiket_hi_devotional",
    "label": "Nachiket — Devotional · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Nachiket",
    "style": "Devotional",
    "useCase": "Devotional",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/69514e306d9df425c69746e1d5087d1d3cef43ccebcd44ff0b14dcc8e9c6963c/api-reference-docs/text-to-speech/voices-audio/v4/nachiket_hi_devotional.mp3"
  },
  {
    "voiceId": "neha_en_customer",
    "label": "Neha — Customer · English",
    "languages": [
      "bn"
    ],
    "name": "Neha",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/784ddf885174bd954fc50939b46177bb8a8f6926b243c6c91d1cf5b7a45ce5b5/api-reference-docs/text-to-speech/voices-audio/v4/neha_en_customer.mp3"
  },
  {
    "voiceId": "neha_en_latenight",
    "label": "Neha — Late night · English",
    "languages": [
      "bn"
    ],
    "name": "Neha",
    "style": "Late night",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/318809622f81b81473ca635c9b189c30ab9e30814a9ca86d89a671dc2e1c2b00/api-reference-docs/text-to-speech/voices-audio/v4/neha_en_latenight.mp3"
  },
  {
    "voiceId": "neha_mr_narration",
    "label": "Neha — Narration · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Neha",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6368c32edd74d7257eb8d4ebd284e3e3f0dd1978c162e5b3634f0b37435b3934/api-reference-docs/text-to-speech/voices-audio/v4/neha_mr_narration.mp3"
  },
  {
    "voiceId": "nila_ta_customer",
    "label": "Nila — Customer · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Nila",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/231a8cad31bbb51eaa93fd9c241621845c878a04d24fef43519fc5f0d181a503/api-reference-docs/text-to-speech/voices-audio/v4/nila_ta_customer.mp3"
  },
  {
    "voiceId": "nilesh_mr_conversation",
    "label": "Nilesh — Conversation · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Nilesh",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/67a6c0965a650a27ec0d13e9c7792f9ab56fb4a055ec5a1cc33b1ca5738ca998/api-reference-docs/text-to-speech/voices-audio/v4/nilesh_mr_conversation.mp3"
  },
  {
    "voiceId": "nimisha_ml_companion",
    "label": "Nimisha — Companion · Malayalam",
    "languages": [
      "bn"
    ],
    "name": "Nimisha",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Malayalam",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/823f5543a4082dac1534347347ee7baec91774c429f29399a48cfeaa14130606/api-reference-docs/text-to-speech/voices-audio/v4/nimisha_ml_companion.mp3"
  },
  {
    "voiceId": "niranjan_or_companion",
    "label": "Niranjan — Companion · Odia",
    "languages": [
      "bn"
    ],
    "name": "Niranjan",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/fa96bef8d9094e7597f0ec5febb0557cd1b30909d60d8066fcd7860dfcf67ce1/api-reference-docs/text-to-speech/voices-audio/v4/niranjan_or_companion.mp3"
  },
  {
    "voiceId": "nupur_en_kids",
    "label": "Nupur — Kids · English",
    "languages": [
      "bn"
    ],
    "name": "Nupur",
    "style": "Kids",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/61ad2bccd4121cb0c82cb5fddd177a1c112b2f7fb432ec112731511e29949fb5/api-reference-docs/text-to-speech/voices-audio/v4/nupur_en_kids.mp3"
  },
  {
    "voiceId": "ojas_en_social",
    "label": "Ojas — Social · English",
    "languages": [
      "bn"
    ],
    "name": "Ojas",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a4042e2589633153f0853c0f06346000e218e67c2020e469d20a884618b081f1/api-reference-docs/text-to-speech/voices-audio/v4/ojas_en_social.mp3"
  },
  {
    "voiceId": "payal_en_edtech",
    "label": "Payal — EdTech · English",
    "languages": [
      "bn"
    ],
    "name": "Payal",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/75f16346429a2c65789337e4576877999efcadbed15f62bc8becb7799eeca188/api-reference-docs/text-to-speech/voices-audio/v4/payal_en_edtech.mp3"
  },
  {
    "voiceId": "pooja_te_conversation",
    "label": "Pooja — Conversation · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Pooja",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a96c79c1c85303155fd12401223af5368022f453405e7dd9f2b4472852be4358/api-reference-docs/text-to-speech/voices-audio/v4/pooja_te_conversation.mp3"
  },
  {
    "voiceId": "pooja_gu_conversational",
    "label": "Pooja — Conversational · Gujarati",
    "languages": [
      "bn"
    ],
    "name": "Pooja",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Gujarati",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b3b162bd98c54dfa63c6b4dab04ab75b7fd3cfcbfca80e8a6b40e73362457c82/api-reference-docs/text-to-speech/voices-audio/v4/pooja_gu_conversational.mp3"
  },
  {
    "voiceId": "pooja_gu_customer",
    "label": "Pooja — Customer · Gujarati",
    "languages": [
      "bn"
    ],
    "name": "Pooja",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Gujarati",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7dc0587f3081ad8dfd3d009f27277fb5c734b3763358804bd71a1449400702b8/api-reference-docs/text-to-speech/voices-audio/v4/pooja_gu_customer.mp3"
  },
  {
    "voiceId": "prajwal_kn_narration",
    "label": "Prajwal — Narration · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Prajwal",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/4b53a738deed1cfa4b3286500b5155d6f4a8ccd955fb8214624440327e1044a1/api-reference-docs/text-to-speech/voices-audio/v4/prajwal_kn_narration.mp3"
  },
  {
    "voiceId": "prasanta_or_documentary",
    "label": "Prasanta — Documentary · Odia",
    "languages": [
      "bn"
    ],
    "name": "Prasanta",
    "style": "Documentary",
    "useCase": "Narration & stories",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/90ea3dc599808e98c931c0d934a4bfecfbb83aa219642dc850e66ff3f6650373/api-reference-docs/text-to-speech/voices-audio/v4/prasanta_or_documentary.mp3"
  },
  {
    "voiceId": "priya_hi_recovery",
    "label": "Priya — Recovery · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Priya",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e7e92c9dec40114431b7b627789d2ca7c1b8ab9de7af17d1374bd11ccda533a9/api-reference-docs/text-to-speech/voices-audio/v4/priya_hi_recovery.mp3"
  },
  {
    "voiceId": "rahul_hi_conversational",
    "label": "Rahul — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Rahul",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/57e80f0b16fbd1b59c38048e4ebcd2957915bbc6d1b380972d611322551c81e1/api-reference-docs/text-to-speech/voices-audio/v4/rahul_hi_conversational.mp3"
  },
  {
    "voiceId": "rashmita_or_companion",
    "label": "Rashmita — Companion · Odia",
    "languages": [
      "bn"
    ],
    "name": "Rashmita",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c151312fecc592aba9e6a1e334c9162902ed637ae5a87c06ecc019d30735a55b/api-reference-docs/text-to-speech/voices-audio/v4/rashmita_or_companion.mp3"
  },
  {
    "voiceId": "ratan_hi_customer_expressive",
    "label": "Ratan — Customer expressive · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Customer expressive",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6e84315f75093f05cc538c9c3a4efb2dcbb1f787bc94cea6e8b2aa3e092670c4/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_customer_expressive.mp3"
  },
  {
    "voiceId": "ratan_hi_devotional",
    "label": "Ratan — Devotional · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Devotional",
    "useCase": "Devotional",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e5e6b766098355bdba760e2ec062382445bf77b2f87302ddb75a25ab72bd1bfa/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_devotional.mp3"
  },
  {
    "voiceId": "ratan_hi_documentary",
    "label": "Ratan — Documentary · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Documentary",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d599b12f983902342b09f5058265ea6c3b53437f94748fd1559c6e2576841f8f/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_documentary.mp3"
  },
  {
    "voiceId": "ratan_hi_latenight",
    "label": "Ratan — Late night · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Late night",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/133dcd17c5bcfaab96c196e1e521b49f11447858381f63c843bf0185cb9bddba/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_latenight.mp3"
  },
  {
    "voiceId": "ratan_hi_latenight_warm",
    "label": "Ratan — Late night warm · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Late night warm",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a7d8cd1d0709fd4d4de4dde9a7156f18fef01cc572c518c7caa6498645cc2f7f/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_latenight_warm.mp3"
  },
  {
    "voiceId": "ratan_hi_recovery",
    "label": "Ratan — Recovery · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ce7c0f9b50b66cabab2ed95aec1ec5814c3fb2b4ea7b8c60586a0647420f5ac9/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_recovery.mp3"
  },
  {
    "voiceId": "ratan_hi_social",
    "label": "Ratan — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/54fc88dd8f42b3b4130600e6c4a3bc28c988ac7f5564aa1db0c81902916520a0/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_social.mp3"
  },
  {
    "voiceId": "ratan_hi_sports",
    "label": "Ratan — Sports · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ratan",
    "style": "Sports",
    "useCase": "News & sports",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ee4eebf4840548e61bf0ce5c0d1107c68b669654715f31422a696f0bd2ea6a75/api-reference-docs/text-to-speech/voices-audio/v4/ratan_hi_sports.mp3"
  },
  {
    "voiceId": "raviteja_te_narration",
    "label": "Raviteja — Narration · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Raviteja",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/910e574d8189c4be3c2a6a971cb57f9f76f1feba630335e2809b6ba50f679a32/api-reference-docs/text-to-speech/voices-audio/v4/raviteja_te_narration.mp3"
  },
  {
    "voiceId": "rehan_hi_social",
    "label": "Rehan — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Rehan",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/990a96532e44fce8fe5ba49e928dc1d0cbfb7d86206c1236aadb6caef0788172/api-reference-docs/text-to-speech/voices-audio/v4/rehan_hi_social.mp3"
  },
  {
    "voiceId": "ritu_hi_ads_formal",
    "label": "Ritu — Ads formal · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Ads formal",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7d8798ec3a4942b85111e6b41a76fa145025566d821d952317bb0a89489ba503/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_ads_formal.mp3"
  },
  {
    "voiceId": "ritu_hi_ads_informal",
    "label": "Ritu — Ads informal · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Ads informal",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7a7b12f31cb64ac451edab750bd6b6b807a7155e5f903e7baefd0f7f185e0eca/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_ads_informal.mp3"
  },
  {
    "voiceId": "ritu_hi_banking",
    "label": "Ritu — Banking · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Banking",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/4c24615b9a8fa831dab29424da7acb4a1158ba8d3faccc4c67222812c2c27875/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_banking.mp3"
  },
  {
    "voiceId": "ritu_hi_conversation",
    "label": "Ritu — Conversation · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/044158fb8934ce718e42ee99b7959d94a8010c3cbe45042b98bb7c2b3c647152/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_conversation.mp3"
  },
  {
    "voiceId": "ritu_hi_customer",
    "label": "Ritu — Customer · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6166c46a3011ad454d427306f95517ff28d51b225a5543559be0947329d91241/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_customer.mp3"
  },
  {
    "voiceId": "ritu_hi_customer_utility",
    "label": "Ritu — Customer utility · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Customer utility",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/3e0642706d2b6dd348af79e6dc9acba46817259cdfd1056673f133ac10d1d558/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_customer_utility.mp3"
  },
  {
    "voiceId": "ritu_hi_customer_warm",
    "label": "Ritu — Customer warm · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Customer warm",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ca406d3375e874c408c97290cb7cff4c31aed1eefd6a95f340235bf20d986e84/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_customer_warm.mp3"
  },
  {
    "voiceId": "ritu_en_edtech",
    "label": "Ritu — EdTech · English",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/8b84eb15844e8617d6fcd1b61483f828449bf0533fa45b578f1435d099661fa4/api-reference-docs/text-to-speech/voices-audio/v4/ritu_en_edtech.mp3"
  },
  {
    "voiceId": "ritu_hi_edtech",
    "label": "Ritu — EdTech · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c26c7ee55eedc64d1d290ee6a36b0029e37474c0211c5edc14b62153f8b84123/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_edtech.mp3"
  },
  {
    "voiceId": "ritu_hi_edtech_bot",
    "label": "Ritu — EdTech bot · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "EdTech bot",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/14e47c55d09b1b0c602e43c92dd83c1ac248e90ee35aec9f06e35b2195bd7f8e/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_edtech_bot.mp3"
  },
  {
    "voiceId": "ritu_hi_insurance",
    "label": "Ritu — Insurance · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Insurance",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/9ac70b8d250ade238a3150372973ee2e49daf84721ae4f074fdff04eb46587fe/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_insurance.mp3"
  },
  {
    "voiceId": "ritu_mr_insurance",
    "label": "Ritu — Insurance · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Insurance",
    "useCase": "Customer support & banking",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/87f94a6f887150c3f1d88cd56cdc8b6330af252bc802d2eb02d769a48eba35e0/api-reference-docs/text-to-speech/voices-audio/v4/ritu_mr_insurance.mp3"
  },
  {
    "voiceId": "ritu_hi_kids",
    "label": "Ritu — Kids · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Kids",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ce48658709770446369ea239c4520969b85e359c9f862dec923aa46829a45bf3/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_kids.mp3"
  },
  {
    "voiceId": "ritu_en_latenight",
    "label": "Ritu — Late night · English",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Late night",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/340dc44b2eae0ecf3659f08a0bdd0bdb2050528e7d6473b1f96210e15118e94a/api-reference-docs/text-to-speech/voices-audio/v4/ritu_en_latenight.mp3"
  },
  {
    "voiceId": "ritu_en_medical",
    "label": "Ritu — Medical · English",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Medical",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/214b07ce77b582b54078fd9695df7a6de4671829a052d14ab7ffca4c78476108/api-reference-docs/text-to-speech/voices-audio/v4/ritu_en_medical.mp3"
  },
  {
    "voiceId": "ritu_hi_medical",
    "label": "Ritu — Medical · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Medical",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6a7453e6eac1605c670023542e3f8e9cfefa8212c84d1c56007e5f2f3f78ef51/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_medical.mp3"
  },
  {
    "voiceId": "ritu_mr_narration",
    "label": "Ritu — Narration · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/85654bc607d4828fbee853cfce70e708e105f81cf5f6a5db4d87e177eca1162c/api-reference-docs/text-to-speech/voices-audio/v4/ritu_mr_narration.mp3"
  },
  {
    "voiceId": "ritu_en_reels",
    "label": "Ritu — Reels · English",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Reels",
    "useCase": "Social & reels",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c44546adee52bb46342212ba452a11706472040265c06831cca377dc60b4307c/api-reference-docs/text-to-speech/voices-audio/v4/ritu_en_reels.mp3"
  },
  {
    "voiceId": "ritu_hi_reels",
    "label": "Ritu — Reels · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Reels",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f2803bfe8f756954db8c2ef572f3ccaad4d1e97683c81f3e2bd4d4961c86690b/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_reels.mp3"
  },
  {
    "voiceId": "ritu_hi_sales",
    "label": "Ritu — Sales · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Sales",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a44530d3c5fb6380912b282926e32742b64af48267a11e8410fd759a8cafd87e/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_sales.mp3"
  },
  {
    "voiceId": "ritu_hi_social",
    "label": "Ritu — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ec911c655184355d19f3f03600208fbcf1ac1333f08e0b45c340a0671a455a26/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_social.mp3"
  },
  {
    "voiceId": "ritu_hi_social_lively",
    "label": "Ritu — Social lively · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Ritu",
    "style": "Social lively",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b95d3ac9cc1936f814b094d008389914fad5b23ebe1427d9400b9213e7c8e82c/api-reference-docs/text-to-speech/voices-audio/v4/ritu_hi_social_lively.mp3"
  },
  {
    "voiceId": "rohan_en_recovery",
    "label": "Rohan — Recovery · English",
    "languages": [
      "bn"
    ],
    "name": "Rohan",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/091e976a785ae20bc09bfdee7b8456f33aabd3fb727abdc9c76fa694b2377849/api-reference-docs/text-to-speech/voices-audio/v4/rohan_en_recovery.mp3"
  },
  {
    "voiceId": "roopa_hi_companion",
    "label": "Roopa — Companion · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Roopa",
    "gender": "female",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c0e108dd7fb08e1a9abc566e1ebf3899759910839e59e69d29fe5bb623fc53c9/api-reference-docs/text-to-speech/voices-audio/v4/roopa_hi_companion.mp3"
  },
  {
    "voiceId": "roopa_bn_conversational",
    "label": "Roopa — Conversational · Bengali",
    "languages": [
      "bn"
    ],
    "name": "Roopa",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Bengali",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/be0196c8a02c4ad9e4ad59cc746b38afaf7d7f0f046efd5bea9dfb270a3b4f5b/api-reference-docs/text-to-speech/voices-audio/v4/roopa_bn_conversational.mp3"
  },
  {
    "voiceId": "roopa_en_conversational",
    "label": "Roopa — Conversational · English",
    "languages": [
      "bn"
    ],
    "name": "Roopa",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/dc4a25ccbe0aba63bc8e0a9b37a0010cc6a18399eb456b91f3bad4b4842cf818/api-reference-docs/text-to-speech/voices-audio/v4/roopa_en_conversational.mp3"
  },
  {
    "voiceId": "roopa_hi_conversational",
    "label": "Roopa — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Roopa",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c0de83de995d029190e0b600b291b7f55758ae22ed6aae2f042727ed97eba5ca/api-reference-docs/text-to-speech/voices-audio/v4/roopa_hi_conversational.mp3"
  },
  {
    "voiceId": "roopa_hi_market",
    "label": "Roopa — Market · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Roopa",
    "style": "Market",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/9bddc663bf9d5c2c4f598e0bd3003ac92a314e4174360adede4e6c1387214b17/api-reference-docs/text-to-speech/voices-audio/v4/roopa_hi_market.mp3"
  },
  {
    "voiceId": "roopa_hi_narration",
    "label": "Roopa — Narration · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Roopa",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6fa29e30d0c7efeaca04abde6e38d2f3779c7d89f30903642e30445e0a0fbc07/api-reference-docs/text-to-speech/voices-audio/v4/roopa_hi_narration.mp3"
  },
  {
    "voiceId": "roopa_hi_recovery",
    "label": "Roopa — Recovery · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Roopa",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/910444f2b0347b545b7dd5500e1ba3d4fc4a4bfc0f1bdc658216db6c237eac4b/api-reference-docs/text-to-speech/voices-audio/v4/roopa_hi_recovery.mp3"
  },
  {
    "voiceId": "rupali_mr_stories",
    "label": "Rupali — Stories · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Rupali",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6d8407b06125ba16f6619b11d4689c08d6b6cce016c91f31df348e3912b7c5bb/api-reference-docs/text-to-speech/voices-audio/v4/rupali_mr_stories.mp3"
  },
  {
    "voiceId": "rustom_en_suspense",
    "label": "Rustom — Suspense · English",
    "languages": [
      "bn"
    ],
    "name": "Rustom",
    "style": "Suspense",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/81ae634ec8554daea711536dd5cc3f1ba4e6fc6e3860dddd21f895982875517e/api-reference-docs/text-to-speech/voices-audio/v4/rustom_en_suspense.mp3"
  },
  {
    "voiceId": "sahana_kn_customer",
    "label": "Sahana — Customer · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Sahana",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ea494e289ae76c8be899b6243010aa285dbace5d82516c9f36657b643dabbeeb/api-reference-docs/text-to-speech/voices-audio/v4/sahana_kn_customer.mp3"
  },
  {
    "voiceId": "sanchita_hi_ads_formal",
    "label": "Sanchita — Ads formal · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Ads formal",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/06f1dbb311662016cecb825afc69165ed6b72fcf2902284e5c733afa7e728667/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_ads_formal.mp3"
  },
  {
    "voiceId": "sanchita_hi_ads_informal",
    "label": "Sanchita — Ads informal · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Ads informal",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/1cf36d0b5b9a0df03ad6e10414e50dbbafa09339b33f9a10a69a40168aa3d805/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_ads_informal.mp3"
  },
  {
    "voiceId": "sanchita_hi_assistant",
    "label": "Sanchita — Assistant · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Assistant",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/62ffd9128b2f126453f765adfa3e4bedf8b7b283138071850ba47b8cd19eb988/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_assistant.mp3"
  },
  {
    "voiceId": "sanchita_hi_banking",
    "label": "Sanchita — Banking · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Banking",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a7e018b0d14c6f466a28e3e6317759a8c2209921f0a26a452a4c8d3efa64b996/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_banking.mp3"
  },
  {
    "voiceId": "sanchita_en_companion",
    "label": "Sanchita — Companion · English",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "gender": "female",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a829f14e0037d9f711640c37bd60c4541edbe78643255f18ef85947de476bc11/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_en_companion.mp3"
  },
  {
    "voiceId": "sanchita_enhi_companion",
    "label": "Sanchita — Companion · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/4e20a905701cd2634005b246fa4f6fb58be82f8ae46e60de1a22ea017b3a0db8/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_enhi_companion.mp3"
  },
  {
    "voiceId": "sanchita_hi_edtech",
    "label": "Sanchita — EdTech · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/fd9f880a7df0c2a9e32f228a2e7a75995a1b933026e6ee8e648b000e99a0ce27/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_edtech.mp3"
  },
  {
    "voiceId": "sanchita_hi_feedback",
    "label": "Sanchita — Feedback · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Feedback",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/11e9cbd9ae11b4ba2de7df8841ae62d608a54383ad4d51b14ab9e2ff9b333330/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_feedback.mp3"
  },
  {
    "voiceId": "sanchita_en_insurance",
    "label": "Sanchita — Insurance · English",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Insurance",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/58b15204da00c8140d5ee20c1f340bdf48147d543dfa6f49486c88e2442c8389/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_en_insurance.mp3"
  },
  {
    "voiceId": "sanchita_hi_interview",
    "label": "Sanchita — Interview · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Interview",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c4417819c08fd809dc4cdda2c07d38ee2b138496b0ded1593ec47082423421d9/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_interview.mp3"
  },
  {
    "voiceId": "sanchita_hi_kyc",
    "label": "Sanchita — KYC · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "KYC",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/4c59d4fcfb917b223237534746f2502abd6aca504ffe4b630d082ae9d07384c5/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_kyc.mp3"
  },
  {
    "voiceId": "sanchita_en_market",
    "label": "Sanchita — Market · English",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Market",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/087b07ede9eb693b8c930e7893cb7f5a62263b22dcc6de4a9f6d69d3e0e8ce9d/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_en_market.mp3"
  },
  {
    "voiceId": "sanchita_hi_market",
    "label": "Sanchita — Market · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Market",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b712eaa2c401d0101351222d4ae19b4cc54a69240439311fce7241455c8f57a8/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_market.mp3"
  },
  {
    "voiceId": "sanchita_en_recovery",
    "label": "Sanchita — Recovery · English",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/46a1b836dcd8941903affbef16be47af73e5d15609d28b344432e819e9ce3e90/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_en_recovery.mp3"
  },
  {
    "voiceId": "sanchita_hi_romantic",
    "label": "Sanchita — Romantic · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Romantic",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ed387d5c286601236c4298fae60441a4d5e00eebced4c4202ca998d0d6733674/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_romantic.mp3"
  },
  {
    "voiceId": "sanchita_en_social",
    "label": "Sanchita — Social · English",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c8d5687d3ae52c332e79addbbabc7af09303203d5aac54b3ecdfbda73312d31a/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_en_social.mp3"
  },
  {
    "voiceId": "sanchita_hi_social",
    "label": "Sanchita — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sanchita",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/377081d185ef9193fb1c3ad2e0956767868743f158d38e8913f7bdb7e0ececdf/api-reference-docs/text-to-speech/voices-audio/v4/sanchita_hi_social.mp3"
  },
  {
    "voiceId": "sarang_en_narration",
    "label": "Sarang — Narration · English",
    "languages": [
      "bn"
    ],
    "name": "Sarang",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a12d4c2e059416db6b1087547db9b84f9d1eb4e6637d5b559c694f83ad9d6056/api-reference-docs/text-to-speech/voices-audio/v4/sarang_en_narration.mp3"
  },
  {
    "voiceId": "sarika_hi_conversation",
    "label": "Sarika — Conversation · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sarika",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/5cb12394f56dabddc30f8de5233af9413d54e38a16dc4f7fd2e3054c7f2e39ed/api-reference-docs/text-to-speech/voices-audio/v4/sarika_hi_conversation.mp3"
  },
  {
    "voiceId": "senthil_ta_documentary",
    "label": "Senthil — Documentary · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Senthil",
    "style": "Documentary",
    "useCase": "Narration & stories",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/23074f24b78135d88429d5568c6b26e273648d88cced85630c7b33f9e520e60a/api-reference-docs/text-to-speech/voices-audio/v4/senthil_ta_documentary.mp3"
  },
  {
    "voiceId": "shabana_en_edtech",
    "label": "Shabana — EdTech · English",
    "languages": [
      "bn"
    ],
    "name": "Shabana",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/aac480d83c73eb6c7a08a1958417cc90728f774415a54608af84cfd350f97e48/api-reference-docs/text-to-speech/voices-audio/v4/shabana_en_edtech.mp3"
  },
  {
    "voiceId": "shalini_en_companion",
    "label": "Shalini — Companion · English",
    "languages": [
      "bn"
    ],
    "name": "Shalini",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7eec2eb8b58e9fe43b9889b8cb2462fe329cf0caed20b4a79d9613df311baefa/api-reference-docs/text-to-speech/voices-audio/v4/shalini_en_companion.mp3"
  },
  {
    "voiceId": "shalini_hi_companion",
    "label": "Shalini — Companion · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shalini",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d17943b68935fcf9751be86c4fd040c0d143b579cbfb729b8688960745a18200/api-reference-docs/text-to-speech/voices-audio/v4/shalini_hi_companion.mp3"
  },
  {
    "voiceId": "shalini_enhi_companion",
    "label": "Shalini — Companion · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Shalini",
    "gender": "female",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f087de607caa85ae95a139cfa01fe44ceaafd9384f90eb15ab4cc6d03526b542/api-reference-docs/text-to-speech/voices-audio/v4/shalini_enhi_companion.mp3"
  },
  {
    "voiceId": "shalini_en_customer",
    "label": "Shalini — Customer · English",
    "languages": [
      "bn"
    ],
    "name": "Shalini",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ba604edc2f5b753036db00f2285d3560ea430b3270d39ec02f915f6caceb3f29/api-reference-docs/text-to-speech/voices-audio/v4/shalini_en_customer.mp3"
  },
  {
    "voiceId": "shalini_enhi_customer",
    "label": "Shalini — Customer · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Shalini",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c92339df54ec6c89f6ff724cf1313838a90c6a38514121d2ffd3aca61a51323c/api-reference-docs/text-to-speech/voices-audio/v4/shalini_enhi_customer.mp3"
  },
  {
    "voiceId": "shalini_hi_social",
    "label": "Shalini — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shalini",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/26682336b3dd8739328b8202b515c66782ab6363c94a3bf0d45c2ee3839cdd1e/api-reference-docs/text-to-speech/voices-audio/v4/shalini_hi_social.mp3"
  },
  {
    "voiceId": "shilpa_hi_narration",
    "label": "Shilpa — Narration · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shilpa",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d7a576b84395b51bb73c8a6e954e185de8332c2728c65542ab443d565f43a297/api-reference-docs/text-to-speech/voices-audio/v4/shilpa_hi_narration.mp3"
  },
  {
    "voiceId": "shreya_hi_conversational",
    "label": "Shreya — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shreya",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ff17f49296fb8cccfdf81e0827aa3c2853ff94834d24d7873707a6985d89cb42/api-reference-docs/text-to-speech/voices-audio/v4/shreya_hi_conversational.mp3"
  },
  {
    "voiceId": "shreya_hi_news",
    "label": "Shreya — News · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shreya",
    "style": "News",
    "useCase": "News & sports",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/4a348769224708b15d612d55a9864f92e514891c38d249bc08d6b98f2aa6e1ec/api-reference-docs/text-to-speech/voices-audio/v4/shreya_hi_news.mp3"
  },
  {
    "voiceId": "shruti_hi_edtech",
    "label": "Shruti — EdTech · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shruti",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f8de95bbb20473a0badcff27073545f4b7a77ec56e9fa1668a5bde3ea148f505/api-reference-docs/text-to-speech/voices-audio/v4/shruti_hi_edtech.mp3"
  },
  {
    "voiceId": "shubh_en_ads",
    "label": "Shubh — Ads · English",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e8a4caadbfbb3d7b24bb9b77c5673f764d4d24fe9b27919346a10d5350d59e38/api-reference-docs/text-to-speech/voices-audio/v4/shubh_en_ads.mp3"
  },
  {
    "voiceId": "shubh_hi_ads",
    "label": "Shubh — Ads · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/07532b9e590bb051a16414edb5c93567f86669c3d2ebba94badb053c52ecf730/api-reference-docs/text-to-speech/voices-audio/v4/shubh_hi_ads.mp3"
  },
  {
    "voiceId": "shubh_enhi_ads",
    "label": "Shubh — Ads · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/7fc5197dd195e55d8eaf1c7904129309f19a7f8c6ac1ed558b43b59f3d235b8f/api-reference-docs/text-to-speech/voices-audio/v4/shubh_enhi_ads.mp3"
  },
  {
    "voiceId": "shubh_en_audiobook",
    "label": "Shubh — Audiobook · English",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Audiobook",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d3bb87ebbe5a3378b2c5c79034b30e7a481820b75ab9235f51de6452d53d27dc/api-reference-docs/text-to-speech/voices-audio/v4/shubh_en_audiobook.mp3"
  },
  {
    "voiceId": "shubh_enhi_banking",
    "label": "Shubh — Banking · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "gender": "male",
    "style": "Banking",
    "useCase": "Customer support & banking",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/bccc6e86466012b69e96ea6a946e849830f949660c46cd2952b8fa444842afc7/api-reference-docs/text-to-speech/voices-audio/v4/shubh_enhi_banking.mp3"
  },
  {
    "voiceId": "shubh_enhi_companion",
    "label": "Shubh — Companion · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "gender": "male",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a8f5b085e333e12b52d39da0babae567fa4f98a498d5639405b2a16f0fc95b45/api-reference-docs/text-to-speech/voices-audio/v4/shubh_enhi_companion.mp3"
  },
  {
    "voiceId": "shubh_hi_customer",
    "label": "Shubh — Customer · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/cdb8a83b9c799077346ba3db54d2c7a36cd28ca7f983eacc48aba7f0af7082f3/api-reference-docs/text-to-speech/voices-audio/v4/shubh_hi_customer.mp3"
  },
  {
    "voiceId": "shubh_hi_devotional",
    "label": "Shubh — Devotional · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Devotional",
    "useCase": "Devotional",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/5c37886206739bb1ce76833afa5775f88c9da437a1f47b0079061d182f041ebe/api-reference-docs/text-to-speech/voices-audio/v4/shubh_hi_devotional.mp3"
  },
  {
    "voiceId": "shubh_hi_ecomm",
    "label": "Shubh — E-commerce · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "gender": "male",
    "style": "E-commerce",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6bd7455555a2c5b164ac35a8e99f0b7c860c28142261c8b14cb76b4ab96ba227/api-reference-docs/text-to-speech/voices-audio/v4/shubh_hi_ecomm.mp3"
  },
  {
    "voiceId": "shubh_en_narration",
    "label": "Shubh — Narration · English",
    "languages": [
      "bn",
      "en"
    ],
    "name": "Shubh",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d9b8d888106e0e04857cf843705481d160cbfa964be0fb36517fa6cdac38d0eb/api-reference-docs/text-to-speech/voices-audio/v4/shubh_en_narration.mp3"
  },
  {
    "voiceId": "shubh_en_narration_gentle",
    "label": "Shubh — Narration gentle · English",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Narration gentle",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/eb702b8b8cab070e593b9ea249dcd3346f2364e11061d929ced7245a28a9c812/api-reference-docs/text-to-speech/voices-audio/v4/shubh_en_narration_gentle.mp3"
  },
  {
    "voiceId": "shubh_en_numbers",
    "label": "Shubh — Numbers · English",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Numbers",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/74b7a843b23fb4cc02a26917ad9acbbe2df54a0add2dc9a7f92daa22ad0a4f7e/api-reference-docs/text-to-speech/voices-audio/v4/shubh_en_numbers.mp3"
  },
  {
    "voiceId": "shubh_en_recovery",
    "label": "Shubh — Recovery · English",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/cfc705236d37973dd8dd6481f3eb868d512ceaad65e483d924d9f5dfe6583e20/api-reference-docs/text-to-speech/voices-audio/v4/shubh_en_recovery.mp3"
  },
  {
    "voiceId": "shubh_hi_recovery",
    "label": "Shubh — Recovery · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/3183ddda99ae531fdd45ca43868b0bba80ccc4ca1d4591d2811d3d8d7d91b8f1/api-reference-docs/text-to-speech/voices-audio/v4/shubh_hi_recovery.mp3"
  },
  {
    "voiceId": "shubh_en_sports",
    "label": "Shubh — Sports · English",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Sports",
    "useCase": "News & sports",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/539a1df1d021834f0414a8b9cd637d8aa22968bde4ea08229c45dcdd9559219b/api-reference-docs/text-to-speech/voices-audio/v4/shubh_en_sports.mp3"
  },
  {
    "voiceId": "shubh_hi_stories_dramatic",
    "label": "Shubh — Stories dramatic · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Stories dramatic",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/e21aa7ae1462123ff6642842e3acbffb1b80648d14514b64cc86ae2c0079c88c/api-reference-docs/text-to-speech/voices-audio/v4/shubh_hi_stories_dramatic.mp3"
  },
  {
    "voiceId": "shubh_hi_stories_mixed",
    "label": "Shubh — Stories mixed · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Shubh",
    "style": "Stories mixed",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/005555f36dd32351a486dd34221e84ba45b0d7aae284a8347ab66f4bae00f939/api-reference-docs/text-to-speech/voices-audio/v4/shubh_hi_stories_mixed.mp3"
  },
  {
    "voiceId": "simran_en_ads",
    "label": "Simran — Ads · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/251ceb35c06f60e903ef1dbd0f84e62c0773712eddcb3c4042272a4047168c00/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_ads.mp3"
  },
  {
    "voiceId": "simran_hi_assistant",
    "label": "Simran — Assistant · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Assistant",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d2f5bda1529e7beea227a2ecf189411c5e358c19eec35862ec9f1d77f787c90c/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_assistant.mp3"
  },
  {
    "voiceId": "simran_en_automobile",
    "label": "Simran — Automobile · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Automobile",
    "useCase": "Sales & ads",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c9f57b2ae6fd736fdc9ce9563ae6f58b273b9668232bdc0b073621b6bd11c698/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_automobile.mp3"
  },
  {
    "voiceId": "simran_hi_automobile",
    "label": "Simran — Automobile · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Automobile",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d45c66519b2e3b0959274e716c2ebbdb2a68488b7379daa0849d449c97ea0b8b/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_automobile.mp3"
  },
  {
    "voiceId": "simran_enhi_banking_expressive",
    "label": "Simran — Banking expressive · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Banking expressive",
    "useCase": "Customer support & banking",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/11b45cbaf9d35d06577957f43832bb32cc4ee81324424979d3d725be8cf9e1e6/api-reference-docs/text-to-speech/voices-audio/v4/simran_enhi_banking_expressive.mp3"
  },
  {
    "voiceId": "simran_enhi_companion",
    "label": "Simran — Companion · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d64b520bcda642cf0d48492949ffd7de2a3338264fa9ad1a3180a7ece4b37415/api-reference-docs/text-to-speech/voices-audio/v4/simran_enhi_companion.mp3"
  },
  {
    "voiceId": "simran_en_conversation",
    "label": "Simran — Conversation · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/452df4e102cd7b8ad615f23ddd5121a3c4d46a47c075709d22e610dc6d6d5c2e/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_conversation.mp3"
  },
  {
    "voiceId": "simran_hi_conversation",
    "label": "Simran — Conversation · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/670348c1c1630ea47f84d8a798e73aec7c09c5ebf413a50ab3caceaffff037d7/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_conversation.mp3"
  },
  {
    "voiceId": "simran_en_customer",
    "label": "Simran — Customer · English",
    "languages": [
      "bn",
      "en"
    ],
    "name": "Simran",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/13a72505e94a310e5d0840ccc6e5e8f79b108dbf6a1d3fe12d7caf92d3db95da/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_customer.mp3"
  },
  {
    "voiceId": "simran_enhi_customer",
    "label": "Simran — Customer · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/93515ca664188150aded7098bac3b9539b0243e8e11c694b285dc41110f853a6/api-reference-docs/text-to-speech/voices-audio/v4/simran_enhi_customer.mp3"
  },
  {
    "voiceId": "simran_en_edtech",
    "label": "Simran — EdTech · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "EdTech",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/274d2e8d7dc710c30d8b73f94ad890849666c9c084fd75befcd824b8fc84df23/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_edtech.mp3"
  },
  {
    "voiceId": "simran_en_edtech_bot",
    "label": "Simran — EdTech bot · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "EdTech bot",
    "useCase": "Education & kids",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d58dedf590c8e15fd1062d05d539908339b2dcdaa3fd339bede46cc264636066/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_edtech_bot.mp3"
  },
  {
    "voiceId": "simran_hi_latenight",
    "label": "Simran — Late night · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Late night",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/5bfe591394a5a637d87482f57269683d76142de6ae90c35985af09418822853f/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_latenight.mp3"
  },
  {
    "voiceId": "simran_en_narration",
    "label": "Simran — Narration · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/b2dc1211fa0c9319a4b99ed1b076c59f87c4466d880cdd9b579adc181a46e329/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_narration.mp3"
  },
  {
    "voiceId": "simran_hi_narration",
    "label": "Simran — Narration · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/506867940992bd801b067cc7953d77d00ced6305567dc57eec64c472e08bf3bb/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_narration.mp3"
  },
  {
    "voiceId": "simran_hi_news",
    "label": "Simran — News · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "News",
    "useCase": "News & sports",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/70c2f5fa263b22233df75d83b5f5373126e868fac963c4c1a52feafd56fc9c8a/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_news.mp3"
  },
  {
    "voiceId": "simran_hi_news_breaking",
    "label": "Simran — News breaking · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "News breaking",
    "useCase": "News & sports",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/28cc67267f9924a380a77e6ee0ff2f483599150193e810580b390dbc9ed4640e/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_news_breaking.mp3"
  },
  {
    "voiceId": "simran_en_recovery",
    "label": "Simran — Recovery · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/0458b2180e084b86292ce3b1045af9049af5e31be0c116d2c7ed3265894afb89/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_recovery.mp3"
  },
  {
    "voiceId": "simran_hi_recovery",
    "label": "Simran — Recovery · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Recovery",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/41b5daefb4fffd5eac5f7ec9d22e99709e1becc5cfa87b695aee100892973727/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_recovery.mp3"
  },
  {
    "voiceId": "simran_en_sales",
    "label": "Simran — Sales · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Sales",
    "useCase": "Sales & ads",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/15db10589317c567ad74683922113e9274d4d731cc44bdb1a980c3669b07b594/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_sales.mp3"
  },
  {
    "voiceId": "simran_hi_sales",
    "label": "Simran — Sales · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Sales",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/a4a0d30bd397e5d957e71e8d568f68a81f0150e0c32174fa7d894815abf06a62/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_sales.mp3"
  },
  {
    "voiceId": "simran_hi_social_energetic",
    "label": "Simran — Social energetic · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Social energetic",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/921751123c4ac34b125069d92280e2f32b43c808fb3da20844f68b69f11b5807/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_social_energetic.mp3"
  },
  {
    "voiceId": "simran_hi_social_excited",
    "label": "Simran — Social excited · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Social excited",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d9803cc8cfd30695ea768e7133d51fa4a8a8ae198bdb55032b22382a769f6b4b/api-reference-docs/text-to-speech/voices-audio/v4/simran_hi_social_excited.mp3"
  },
  {
    "voiceId": "simran_en_therapist",
    "label": "Simran — Therapist · English",
    "languages": [
      "bn"
    ],
    "name": "Simran",
    "style": "Therapist",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f28739338caf41a29779709b2bda50fd28797b78e8cbf493ae45b99ca455cc64/api-reference-docs/text-to-speech/voices-audio/v4/simran_en_therapist.mp3"
  },
  {
    "voiceId": "snigdha_or_customer",
    "label": "Snigdha — Customer · Odia",
    "languages": [
      "bn"
    ],
    "name": "Snigdha",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/54ce1e6b34c5515d7a449fe2a71e68b3568ee2806b18d04e1476e14aeb139159/api-reference-docs/text-to-speech/voices-audio/v4/snigdha_or_customer.mp3"
  },
  {
    "voiceId": "soham_mr_narration",
    "label": "Soham — Narration · Marathi",
    "languages": [
      "bn"
    ],
    "name": "Soham",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Marathi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/18991b3f41f35d945a497d6c7088b1d095afe69638df7d29d27a83f46a9695d2/api-reference-docs/text-to-speech/voices-audio/v4/soham_mr_narration.mp3"
  },
  {
    "voiceId": "sophia_en_conversational",
    "label": "Sophia — Conversational · English",
    "languages": [
      "bn"
    ],
    "name": "Sophia",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/22318dce6a6cdd4650b286ce35e1d47ad917ac91c725410b02a5efc936874d42/api-reference-docs/text-to-speech/voices-audio/v4/sophia_en_conversational.mp3"
  },
  {
    "voiceId": "soumya_or_stories",
    "label": "Soumya — Stories · Odia",
    "languages": [
      "bn"
    ],
    "name": "Soumya",
    "style": "Stories",
    "useCase": "Narration & stories",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/101c84bbb3d0394661a385c6c8cb142fdf4f9d867340be55c5a776930ca6cecc/api-reference-docs/text-to-speech/voices-audio/v4/soumya_or_stories.mp3"
  },
  {
    "voiceId": "spoorthi_kn_customer",
    "label": "Spoorthi — Customer · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Spoorthi",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/01c5671e9853c6b86826bd38cd043adedb83f23c327f9e41894608cc2cb6f454/api-reference-docs/text-to-speech/voices-audio/v4/spoorthi_kn_customer.mp3"
  },
  {
    "voiceId": "sravani_te_companion",
    "label": "Sravani — Companion · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Sravani",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/2af6aae5e9bf8c069c3a60cc216844c6473cfeb3a4cddc70e104024cc665aa1f/api-reference-docs/text-to-speech/voices-audio/v4/sravani_te_companion.mp3"
  },
  {
    "voiceId": "sreejith_ml_customer",
    "label": "Sreejith — Customer · Malayalam",
    "languages": [
      "bn"
    ],
    "name": "Sreejith",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Malayalam",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/251495766b1dc8809569d3aa48438dcd58a894cf842c1e2f271b511bc0ad8a46/api-reference-docs/text-to-speech/voices-audio/v4/sreejith_ml_customer.mp3"
  },
  {
    "voiceId": "srinath_te_customer",
    "label": "Srinath — Customer · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Srinath",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/83cccb644ec05a38b92e29b28f171e472ee6c843b26033c6e156a09cdda33eb4/api-reference-docs/text-to-speech/voices-audio/v4/srinath_te_customer.mp3"
  },
  {
    "voiceId": "subhashree_or_customer",
    "label": "Subhashree — Customer · Odia",
    "languages": [
      "bn"
    ],
    "name": "Subhashree",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Odia",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c075aac6a0b3087dcdb587c37ff8a2da961510905faf8273dbab7b5bceb64c28/api-reference-docs/text-to-speech/voices-audio/v4/subhashree_or_customer.mp3"
  },
  {
    "voiceId": "suchitra_hi_ecomm",
    "label": "Suchitra — E-commerce · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Suchitra",
    "style": "E-commerce",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ac2be758e9b5f856c1dd25010b741411c3a12e1734e2a9767091ae8813135566/api-reference-docs/text-to-speech/voices-audio/v4/suchitra_hi_ecomm.mp3"
  },
  {
    "voiceId": "suchitra_kn_narration",
    "label": "Suchitra — Narration · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Suchitra",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/437ac36b3362d2880f81857c8a7a524b4ba3d0ee89be425e2b4ab2997df4cb5c/api-reference-docs/text-to-speech/voices-audio/v4/suchitra_kn_narration.mp3"
  },
  {
    "voiceId": "suhani_hi_social",
    "label": "Suhani — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Suhani",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/0c9bc8e9d982dd852d99e18e60e57ae818c89286b377a9a01d920fa2cf9787e9/api-reference-docs/text-to-speech/voices-audio/v4/suhani_hi_social.mp3"
  },
  {
    "voiceId": "suman_hi_companion",
    "label": "Suman — Companion · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Suman",
    "style": "Companion",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/067b21d42d90334b95a0be51118a1aef4abd015d02e3ef130823c74eef49c110/api-reference-docs/text-to-speech/voices-audio/v4/suman_hi_companion.mp3"
  },
  {
    "voiceId": "sumit_hi_conversational",
    "label": "Sumit — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sumit",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/8bafd726b07738b77cc8617b8ba2fff26e79c7d651ed634caed10ef97a931fa5/api-reference-docs/text-to-speech/voices-audio/v4/sumit_hi_conversational.mp3"
  },
  {
    "voiceId": "sunny_hi_ads",
    "label": "Sunny — Ads · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sunny",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/98e9793c80ab28378f4cd87f9302b81c5fd06510588c7e407c0550bf4f1fd980/api-reference-docs/text-to-speech/voices-audio/v4/sunny_hi_ads.mp3"
  },
  {
    "voiceId": "sunny_enhi_customer",
    "label": "Sunny — Customer · Hinglish",
    "languages": [
      "bn"
    ],
    "name": "Sunny",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Hinglish",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/d915ac686aebf379c160d37ea527ed51a40b2fb8895b8cb9b18f259548b37c23/api-reference-docs/text-to-speech/voices-audio/v4/sunny_enhi_customer.mp3"
  },
  {
    "voiceId": "sunny_hi_reels",
    "label": "Sunny — Reels · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Sunny",
    "style": "Reels",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ad5e08e9f4ace0bcc979182574f90c0eb226740bb4b7f7e1fe40f1c02f9fbfba/api-reference-docs/text-to-speech/voices-audio/v4/sunny_hi_reels.mp3"
  },
  {
    "voiceId": "sunny_en_social",
    "label": "Sunny — Social · English",
    "languages": [
      "bn"
    ],
    "name": "Sunny",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c23d16ad4cfabbd9b36b23151729a8d32195e396d9509db67c67c4693d910c9d/api-reference-docs/text-to-speech/voices-audio/v4/sunny_en_social.mp3"
  },
  {
    "voiceId": "tanya_hi_narration",
    "label": "Tanya — Narration · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Tanya",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/721a21769a0dad813d08c9eb2ab1beff21b15fce03e90defe6f776bb83f8fda4/api-reference-docs/text-to-speech/voices-audio/v4/tanya_hi_narration.mp3"
  },
  {
    "voiceId": "tarun_hi_conversational",
    "label": "Tarun — Conversational · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Tarun",
    "style": "Conversational",
    "useCase": "Conversational & companion",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/4f58bb16677f33719e62fb0c469898cb14eab218a48861b38b2e6bf643e785fb/api-reference-docs/text-to-speech/voices-audio/v4/tarun_hi_conversational.mp3"
  },
  {
    "voiceId": "tarun_te_narration",
    "label": "Tarun — Narration · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Tarun",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/2076ec1f39e3631139db011b0c3fa8bed878f771e39dcc055d1460bb79bffa5a/api-reference-docs/text-to-speech/voices-audio/v4/tarun_te_narration.mp3"
  },
  {
    "voiceId": "tarun_hi_sales",
    "label": "Tarun — Sales · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Tarun",
    "style": "Sales",
    "useCase": "Sales & ads",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/92e73315340fb7237a4cf3384a6e90c914f724e8037afdf321617f9bae5742f9/api-reference-docs/text-to-speech/voices-audio/v4/tarun_hi_sales.mp3"
  },
  {
    "voiceId": "thenmozhi_ta_customer",
    "label": "Thenmozhi — Customer · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Thenmozhi",
    "style": "Customer",
    "useCase": "Customer support & banking",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/ce66e139409ea9801f150afa50c0b897e9cbf46556d22dcc34a96bbab0a0cb1a/api-reference-docs/text-to-speech/voices-audio/v4/thenmozhi_ta_customer.mp3"
  },
  {
    "voiceId": "vaibhav_hi_social",
    "label": "Vaibhav — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Vaibhav",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/520f4a7357c94bcec517b175bf9c3dbce4e9ebe0019d5be6135bb3bc04573ad2/api-reference-docs/text-to-speech/voices-audio/v4/vaibhav_hi_social.mp3"
  },
  {
    "voiceId": "vandana_hi_ecomm",
    "label": "Vandana — E-commerce · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Vandana",
    "style": "E-commerce",
    "useCase": "Customer support & banking",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/f8cc3ac84f54c08f9959a3f21537c3d7e12e503f2cd9dc6c58ec7d66c893d417/api-reference-docs/text-to-speech/voices-audio/v4/vandana_hi_ecomm.mp3"
  },
  {
    "voiceId": "varun_en_ads",
    "label": "Varun — Ads · English",
    "languages": [
      "bn"
    ],
    "name": "Varun",
    "style": "Ads",
    "useCase": "Sales & ads",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/4fc90fc055a15e5b2a2aa53b801bae43a9174a8a92db705fad4774d9f7fad186/api-reference-docs/text-to-speech/voices-audio/v4/varun_en_ads.mp3"
  },
  {
    "voiceId": "varun_en_suspense",
    "label": "Varun — Suspense · English",
    "languages": [
      "bn"
    ],
    "name": "Varun",
    "style": "Suspense",
    "useCase": "Narration & stories",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/5172b5e69caa2f730a18a2d15df9ba12c5ba378acadd691dbe20ac3c90d7b677/api-reference-docs/text-to-speech/voices-audio/v4/varun_en_suspense.mp3"
  },
  {
    "voiceId": "venkat_te_narration",
    "label": "Venkat — Narration · Telugu",
    "languages": [
      "bn"
    ],
    "name": "Venkat",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Telugu",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/0fa6b4bf60c45d77157779e398f766194a729da3d40781fe09af4839cfb2a581/api-reference-docs/text-to-speech/voices-audio/v4/venkat_te_narration.mp3"
  },
  {
    "voiceId": "vijay_ta_narration",
    "label": "Vijay — Narration · Tamil",
    "languages": [
      "bn"
    ],
    "name": "Vijay",
    "style": "Narration",
    "useCase": "Narration & stories",
    "languageLabel": "Tamil",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/213754d337dfb33d123bc0eb95f0dbcf7b6ec2487db21e1b2af1d197ade948e9/api-reference-docs/text-to-speech/voices-audio/v4/vijay_ta_narration.mp3"
  },
  {
    "voiceId": "vipul_hi_social",
    "label": "Vipul — Social · Hindi",
    "languages": [
      "bn"
    ],
    "name": "Vipul",
    "style": "Social",
    "useCase": "Social & reels",
    "languageLabel": "Hindi",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/fc02d477f4344673f3a8cd251d2d50b1fd4aa327c08e69840c6eb4e0aebc1ce6/api-reference-docs/text-to-speech/voices-audio/v4/vipul_hi_social.mp3"
  },
  {
    "voiceId": "yashas_kn_sales",
    "label": "Yashas — Sales · Kannada",
    "languages": [
      "bn"
    ],
    "name": "Yashas",
    "style": "Sales",
    "useCase": "Sales & ads",
    "languageLabel": "Kannada",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/c93e65ae556b713feb53314af22c485fc3c4d58b52ec934a6fcba594538eb5cb/api-reference-docs/text-to-speech/voices-audio/v4/yashas_kn_sales.mp3"
  },
  {
    "voiceId": "zarina_en_conversation",
    "label": "Zarina — Conversation · English",
    "languages": [
      "bn"
    ],
    "name": "Zarina",
    "style": "Conversation",
    "useCase": "Conversational & companion",
    "languageLabel": "English",
    "previewUrl": "https://docs.sarvam.ai/_fern-files/sarvam-api-docs.docs.buildwithfern.com/6cb30b7f44013c89cae89741db03254f2d41b23236739e199db089834d32b3c7/api-reference-docs/text-to-speech/voices-audio/v4/zarina_en_conversation.mp3"
  }
];

export const SARVAM_VOICES: SarvamVoice[] = SARVAM_VOICE_ENTRIES.map((voice) => {
  const gender = SARVAM_VOICE_GENDER_OVERRIDES[voice.voiceId];
  return gender ? { ...voice, gender } : voice;
});
