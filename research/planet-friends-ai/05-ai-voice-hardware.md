# 05. AI voice hardware for a Planet Friends plush

Research date: 7 December 2026. Every page cited was read on 7 December 2026
unless another date is given next to it. Labels used throughout:

- **PUBLISHED**: a price or figure printed on the vendor's or distributor's own page.
- **QUOTED**: a supplier quotation found in public (none were requested; nobody was contacted).
- **ESTIMATE**: our own arithmetic, with the working shown.
- **UNVERIFIED**: from a secondary source, a search snippet, or a page we could not open.
- **not found**: looked for and not found. Nothing has been filled in by guesswork.

Limits of this pass. The shared web search allowance ran out before the end,
Alibaba product pages showed a CAPTCHA (not attempted), and the M5Stack,
Waveshare and FoloToy stores refused automated reads (HTTP 429 or 403). Where
that left a gap, the cell says "not found". Bluetooth speaker module pricing
and a few chip vendor (Baidu, Tencent, Jieli) toy stacks are the main gaps.

The question in one line: can a 22 to 25 cm screen free plush for ages 4 to 10
talk in our characters' voices while we keep control of the models,
safeguarding, content, voices, parent accounts, children's data, billing,
firmware updates and product behaviour?

---

## 1. Executive summary

1. **Recommendation: build route C (our own firmware on an ESP32-S3 reference
   design, against our own backend), and launch it in behaviour mode 1
   (curated, pre generated character audio, no live AI on the child's side).**
   Run mode 2 (constrained voice) only after a separate decision by Justin,
   a DPIA and a pilot. Do not ship mode 3 (open conversation) to ages 4 to 10
   on present evidence. Route A (phone plus Bluetooth speaker) is the fallback
   if hardware money is not committed, but it puts a phone next to the child
   and breaks the screen free promise.
2. **Off the shelf "AI chat box for plush" modules cannot be pointed at our
   backend.** None of the marketplace listings we read names its chip or offers
   a custom server; they ship tied to Tuya, Doubao, DeepSeek or "ChatGPT"
   through the supplier's own cloud (section 2, rows W1 to W6). Route B fails
   on seven of the nine control items.
3. **Chinese vendor toy clouds (Volcano Engine Doubao, Alibaba Cloud real time
   AI, Agora, Tuya) route the child's audio through the vendor's cloud.**
   Alibaba's offer shows only China regions and needs a hardware licence via a
   business manager ([Alibaba Cloud, updated 24 Mar 2026](https://help.aliyun.com/en/ims/user-guide/intelligent-hardware-integration)). No documented way to use Claude was found on any of them.
4. **Xiaozhi (github 78/xiaozhi-esp32) is the best starting point for our own
   firmware**: MIT licence, 34.3k stars, 138 board directories, WebSocket or
   MQTT plus UDP with Opus audio, and a configurable bootstrap URL
   ([repo](https://github.com/78/xiaozhi-esp32)). It phones home to xiaozhi.me
   by default, its OTA response defines no firmware signature field, and the
   main community server says "do not use in production". We would fork the
   firmware and write our own gateway (section 3).
5. **Anthropic offers no realtime voice API.** Current Claude models take text
   and image input and give text output ([models overview](https://platform.claude.com/docs/en/about-claude/models/overview)). So the voice loop is a chain: speech to text, Claude, then ElevenLabs text to speech with our character voices.
6. **Running cost per child is dominated by text to speech, not by Claude.**
   Mode 3 on Claude Haiku 5.5 costs about **$0.021 per conversation minute**
   (ESTIMATE, section 4.3): about $3 a month at 5 minutes a day and $9 a month
   at 15 minutes a day. Mode 2 is about $0.20 to $1.10 a month. Mode 1 is a one
   off content cost shared by every child (about $0.66 to voice a 10 minute
   story once).
7. **Latency for a chained loop is about 1 to 2 seconds** from the end of the
   child's speech to the first word back (ESTIMATE, section 4.4). ElatoAI, an
   open ESP32 voice project, claims "<2-3s round-trip globally" ([repo](https://github.com/akdeb/ElatoAI)).
8. **Battery: push to talk, not always listening.** On a 1,500 mAh cell, push
   to talk standby lasts roughly 11 to 25 days and always listening roughly 12
   to 24 hours (ESTIMATE from Espressif's published currents, section 6.3).
   FoloToy's plush board adds a separate low power wake word chip (GX8002) for
   exactly this reason ([BSP](https://raw.githubusercontent.com/FoloToy/bobo-buddy/main/docs/BSP.md)).
   Push to talk also fits the ICO Children's code standard 14 (no collection in
   listening mode, a light when recording).
9. **A certified radio module does not certify the toy.** Under RED there is no
   modular approval; the integrator is the manufacturer ([Microchip RED page](https://www.microchip.com/red)). The finished toy still needs radio and EMC, RF exposure, EN 62115, EN 71, battery (IEC 62133-2, UN38.3), PSTI and, on the CE route, EN 18031. Indicative UK testing budget **about £11,000 to £55,000** (ESTIMATE, section 7).
10. **The hard rule "the child never chats with a model" holds for mode 1 with
    no change.** Mode 2 can be built with no language model at all (speech to
    text plus a fixed grammar plus curated answers), which is the nearest
    thing to the current rule; mode 3 is a new decision by definition
    (THE-STORY section 7, `scripts/check-child-has-no-model.mjs`). Every recent
    AI toy incident we found was a backend or content failure (FoloToy Kumma,
    Bondu, Miko), which is the case for owning the backend rather than renting
    one.

---

## 2. Candidate modules and kits

Prices at quantity 1 / 100 / 1,000. "Our backend?" asks whether the device can
talk to our servers, and how. Certification column is what the seller states;
none was backed by a test report we could see.

### 2a. Development kits and modules (route C candidates)

| # | Candidate | Chip | Mics and front end | Speaker / amp | Radio | Battery | Price 1 / 100 / 1,000 | Certs held | Our backend? | Licence |
|---|---|---|---|---|---|---|---|---|---|---|
| C1 | **ESP32-S3-WROOM-1-N16R8** module ([datasheet v1.8, 2 Mar 2026](https://documentation.espressif.com/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf)) | ESP32-S3, 16 MB flash, 8 MB PSRAM | n/a (add codec) | n/a | Wi-Fi 4, BLE 5 only (no Bluetooth Classic: [Espressif](https://www.espressif.com/en/products/socs/esp32-s3)) | n/a | £4.72 / £3.57 / £3.21 at 650 reel, ex VAT, out of stock, 8 week lead (PUBLISHED, [DigiKey UK](https://www.digikey.co.uk/en/products/detail/espressif-systems/ESP32-S3-WROOM-1-N16R8/16162644)) | FCC ID 2AC7Z-ESPS3WROOM1 ([fccid.io](https://fccid.io/2AC7Z-ESPS3WROOM1)), mapping to WROOM-1 UNVERIFIED; CE/UKCA reports not retrieved | Yes, it runs our firmware | ESP-IDF (Apache-2.0, UNVERIFIED this pass); ESP-SR restricted to Espressif chips |
| C2 | **Espressif ESP-VoCat** (formerly EchoEar; rename UNVERIFIED) ([guide](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp-vocat/user_guide_v1.2.html)) | WROOM-1-N16R16VA | 2 mics, ES8311 + ES7210, echo reference wired | NS4150B 3 W | Wi-Fi 4, BLE 5 | Li-ion connector, TP4057 250 mA charger, BQ27220 fuel gauge ([CNX, 26 Sep 2025](https://www.cnx-software.com/2025/09/26/espressif-echoear-esp32-s3-voice-controlled-ai-chatbot-with-circular-touchscreen-and-mic-array/)) | $69.95 SparkFun, backorder (PUBLISHED, [SparkFun](https://www.sparkfun.com/espressif-esp-vocat.html)); EchoEar about $40 on AliExpress (CNX, Sep 2025, UNVERIFIED); 100 / 1,000 not found | not found | Yes: Xiaozhi `esp-vocat` board, ESP Private Agents | esp-brookesia Apache-2.0 |
| C3 | **ESP32-S3-BOX-3** ([hardware](https://github.com/espressif/esp-box/blob/master/docs/hardware_overview/esp32_s3_box_3/hardware_overview_for_box_3.md)) | WROOM-1, 16 MB / 16 MB | 2 mics, ES8311 + ES7210, echo reference | speaker, amp not named | Wi-Fi 4, BLE 5 | none in main unit (18650 on dock) | $49.95 Adafruit (PUBLISHED, [Adafruit](https://www.adafruit.com/product/5835)); $49.99 Espressif AliExpress 2023 ([CNX, 1 Sep 2023](https://www.cnx-software.com/2023/09/01/esp32-s3-box-3-devkit-comes-with-2-4-inch-display-dual-microphone-pcie-expansion-connector/)); 100 / 1,000 not found | not found | Yes: Xiaozhi, ESPHome, Pipecat ESP32 tested board ([pipecat-esp32](https://github.com/pipecat-ai/pipecat-esp32)) | esp-box Apache-2.0 |
| C4 | **ESP32-S3-Korvo-2** ([guide](https://docs.espressif.com/projects/esp-adf/en/latest/multimedia-boards/dev-boards/user-guide-esp32-s3-korvo-2.html)) | WROOM-1 | 2 mics, ES7210 + ES8311, echo reference | NS4150 3 W | Wi-Fi 4, BLE 5 | 2 pin Li-ion socket, AP5056 | not found | not found | Yes: ESP-ADF, Xiaozhi | ESP-ADF "Espressif MIT" (Espressif chips only) |
| C5 | **ESP32-S3-Korvo-1** ([guide](https://docs.espressif.com/projects/esp-board-manager/en/latest/references/boards/esp32_s3_korvo_1.html)) | WROOM-1, 8 MB PSRAM | 3 analog mics, ES7210 + ES8311 | 3 W class D | Wi-Fi 4, BLE 5 | Li-ion socket, more than 1,000 mAh recommended | not found | not found | Yes: ESP-SR, ESP-Skainet | Espressif MIT |
| C6 | **M5Stack Atom EchoS3R** ([docs](https://docs.m5stack.com/en/core/Atom_EchoS3R)) | ESP32-S3-PICO-1-N8R8 | 1 MEMS mic, ES8311 | NS4150B 1 W | Wi-Fi | none, 5 V | $14.50 (PUBLISHED, [M5Stack shop](https://shop.m5stack.com/products/atom-echos3r-smart-speaker-dev-kit)) / not found / not found | not on page | Yes: Xiaozhi | not stated |
| C7 | **M5Stack CoreS3** ([docs](https://docs.m5stack.com/en/core/CoreS3)) | ESP32-S3, 8 MB / 16 MB | 2 mics, ES7210 | AW88298 1 W | Wi-Fi | 500 mAh built in | not retrieved (HTTP 429) | CE, MIC, FCC, SAR (board level) | Yes: Xiaozhi, Pipecat, ESP Private Agents | not stated |
| C8 | **M5Stack ATOM Echo** ([docs](https://docs.m5stack.com/en/atom/atomecho)) | ESP32-PICO-D4, no PSRAM | 1 PDM mic, no codec, no echo reference | 0.8 W | Wi-Fi 4, BLE 4.0 | none | not retrieved | not on page | Yes (ESPHome, [HA $13 remote](https://www.home-assistant.io/voice_control/thirteen-usd-voice-remote/)) but too weak for LLM audio | not stated |
| C9 | **Seeed ReSpeaker XVF3800 + XIAO ESP32S3** ([wiki](https://wiki.seeedstudio.com/respeaker_xvf3800_introduction/)) | XMOS XVF3800 + ESP32-S3 | 4 mics, on chip AEC, beamforming, noise suppression | LM48511 up to 5 W | Wi-Fi via XIAO | USB 5 V | $60.90 (PUBLISHED, [Seeed](https://www.seeedstudio.com/ReSpeaker-XVF3800-4-Mic-Array-With-XIAO-ESP32S3-p-6489.html)), no volume tiers | CE, FCC, UKDoC | Yes: Xiaozhi board exists | not stated |
| C10 | **Seeed ReSpeaker Lite** ([wiki](https://wiki.seeedstudio.com/reSpeaker_usb_v3/)) | XMOS XU316 (+ XIAO S3 option) | 2 mics, on chip AEC | connector for 5 W speaker | via XIAO | USB | $24.90 (PUBLISHED, [Seeed](https://www.seeedstudio.com/ReSpeaker-Lite-p-5928.html)) | CE, FCC, UKDoC | Yes | not stated |
| C11 | **Seeed XIAO ESP32S3 Sense** ([Seeed](https://www.seeedstudio.com/XIAO-ESP32S3-Sense-p-5639.html)) | S3R8 | 1 digital mic, no codec | none | Wi-Fi, BLE | 3.7 V input, 50 mA charge | $18.90 (PUBLISHED); bulk by quote | CE, FCC, TELEC, UKDoC | Yes | not stated |
| C12 | **Waveshare ESP32-S3-AUDIO-Board** ([docs](https://docs.waveshare.com/ESP32-S3-AUDIO-Board)) | S3R8 | 2 mics, ES8311 + ES7210 | amp to header | Wi-Fi, BLE | MX1.25 Li-ion header with charging | not found (HTTP 403) | not found | Yes: Xiaozhi board | not stated |
| C13 | **Home Assistant Voice Preview Edition** ([HA](https://www.home-assistant.io/voice-pe/)) | ESP32-S3 + XMOS XU316 | AEC, noise removal, AGC | built in | Wi-Fi | none, USB-C 5 V 2 A | $69 / €59 MSRP (PUBLISHED) | not on page | Yes via Home Assistant pipelines (Wyoming STT); not a toy design | "fully open", licence not named on page |
| C14 | **SpotPear ESP32-S3 AI-BOX** ([SpotPear](https://spotpear.com/shop/ESP32-S3-AI-BOX-deepseek-xiaozhi-doubao-0.71inch-LCD-Electronic-Eye-Toy-Doll-Robot/AI-BOX.html)) | ESP32-S3 | not stated | not stated | Wi-Fi | not stated | US$12.9 (PUBLISHED) | not stated | Probably, by re-flashing Xiaozhi (UNVERIFIED); ships with DeepSeek / Doubao | not stated |
| C15 | **ESP32-AIVoice-Z01** ([CNX, 30 Dec 2024](https://www.cnx-software.com/2024/12/30/esp32-aivoice-z01-is-an-esp32-s3-ai-voice-kit-with-dual-microphones-wake-word-detection-noise-reduction-and-echo-cancellation/)) | ESP32-S3-WROOM-1U | 2 PDM mics, AEC claimed | 2.5 W amp | Wi-Fi, BLE | Li-ion interface | US$23.02 (PUBLISHED via CNX) | not stated | Via "AiLinker" backend (OpenAI, Zhipu, Tongyi, Doubao); own firmware possible (UNVERIFIED) | not stated |
| C16 | **Raspberry Pi Zero 2 W** ([product](https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/)) | RP3A0, 512 MB | none | none | Wi-Fi 4, BT 4.2 | 350 mA typical bare board ([docs](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html)) | "$15" (PUBLISHED) | at pip.raspberrypi.com, not read | Yes (Linux) | n/a |
| C17 | **M5Stack Module LLM** (AX630C) ([docs](https://docs.m5stack.com/en/module/Module-LLM)) | AX630C, 4 GB | 1 mic | 1 W | none | 0.5 W idle, 1.5 W full load | not found | not listed | Runs on device STT, Qwen2.5-0.5B, TTS; no Claude | not stated |

Chips used in commercial AI toys beyond Espressif: Beken BK7258 has an
evaluation board guide (Nov 2025) supporting Doubao, OpenAI and DeepSeek APIs
([PDF](https://atta.szlcsc.com/upload/public/pdf/source/20251127/FFF4CC82016B87DA06B6632003E62BE7.pdf));
Alibaba Cloud lists Jieli AC791, ESP32-S3/P4 and BK7258 as supported
([Alibaba Cloud](https://help.aliyun.com/en/ims/user-guide/intelligent-hardware-integration));
Volcano Engine's December 2024 toy partnership names Bestechnic (BES)
([Futu, Dec 2024](https://news.futunn.com/en/post/51429143/the-volcano-engine-creates-an-ai-voice-toy-which-may)).
Rockchip RV1106/RK3308, Allwinner R128/R329 and Bouffalo BL616/618 in a named
shipping AI toy: not found.

**Most realistic basis for a plush.** For prototypes, ESP-VoCat (C2): two mics,
both codecs, 3 W amp, battery connector, charger and fuel gauge, and it runs
Xiaozhi. For production, our own small board around the WROOM-1-N16R8 (C1)
using the same audio chain (ES8311 + ES7210, two mics, NS4150B, an AXP2101
power chip), which is the pattern FoloToy's Bobo plush board uses
([BSP](https://raw.githubusercontent.com/FoloToy/bobo-buddy/main/docs/BSP.md)).
Raspberry Pi and Module LLM class boards draw too much for a battery plush.

### 2b. White label and finished AI voice units (routes B and D)

All PUBLISHED as listed on the marketplace page, seen 7 Dec 2026.

| # | Listing | Chip | Hardware | Price / MOQ | Certs claimed | Cloud / LLM | Our backend? |
|---|---|---|---|---|---|---|---|
| W1 | Shantou Grob Toys BB1882F ([Made-in-China](https://grobtoys.en.made-in-china.com/product/DtkUFijHAIYC/China-Chat-Gpt-Pet-Ai-Plush-Toys-Ai-Voice-Chat-Bot-Intelligent-Dialogue-Plush-Doll-Toy-Multilingual-Ai-Chatbot-Toy-for-Kids.html)) | not stated | lithium battery | US$22.50 to 27.50, MOQ 48 | ASTM, CE, CPSIA, EN71, REACH, RoHS | DeepSeek, Tongyi, Doubao; "global version" ChatGPT; parents can read chat records | No (general OEM only) |
| W2 | SaiLingsi SLS-AI06 ([Made-in-China](https://sailingsi.en.made-in-china.com/product/XuiphCLrhUWD/China-SLS-Tuya-Ai-Interactive-Educational-Voice-Chat-Emotional-Companion-Smart-Kids-Plush-Toy.html)) | not stated | 1,000 mAh, USB-C | US$24, MOQ 1 | not listed | Tuya Smart app, "ChatGPT / compatible LLM" | No |
| W3 | Shenzhen Haiben AXS-1001 pendant ([Made-in-China](https://szhaiben.en.made-in-china.com/product/imXpoatrmEAq/China-AI-Plush-Pendant-Toy-WiFi-Connected-Interactive-Voice-Chat-Companion-Keychain-Gift.html)) | "self developed" | MEMS mic, Wi-Fi, 1,000 mAh, OTA | US$60 (1 to 99) / 55 / 49 (10k+) | ISO, REACH, RoHS, FCC, RED | Tuya app overseas | not stated |
| W4 | Wenzhou Hexi "Xiaozhi" MiaoMiao S3 ([Made-in-China](https://nyy28777hexi.en.made-in-china.com/product/htARWgnHICUP/China-CE-Certified-Custom-ODM-Workspace-Emotional-Chat-Xiaozhi-Ai-Plush-Companion-Toy.html)) | not stated | 4G + Wi-Fi, camera, LCD | US$60 / 55 / 50, MOQ 100 | CE, FCC, RoHS; also "Export Only (May not comply with domestic product standards)" | not stated | No |
| W5 | Kingsun Baby AI13 insert box ([Made-in-China](https://kingsunbaby.en.made-in-china.com/product/XZetpdAxnqTy/China-2025-New-Smart-Original-Ai-Dialogue-Companion-Powered-by-Chatgpt-Storyteller-Chat-History-Checking-with-Customized-Plush-Toy.html)) | not stated | 3 x 3 x 8 cm | US$47 to 50, MOQ 1,000 | material certs only | "Powered by ChatGPT" | No |
| W6 | Alibaba "DIY Modified AI Toy" Doubao ([Alibaba](https://www.alibaba.com/product-introduction/DIY-Modified-AI-Toy-Transforming-Dialogue_1601420057365.html)) | not stated | USB-C | US$29 (10 to 49) / 28 (100+) | EN71, ASTM, OEKO-TEX, ISO 9001 | Doubao; "Pro" tier mentions "API access" | Not documented |
| W7 | FoloToy Magicbox ([FoloToy](https://folotoy.com/products/magicbox)) | unnamed | insert for any toy | $99 then $4.9 a month after a one month trial | not found | FoloToy cloud; self host option (W7a) | Partly: self host server is a Docker image with config only in a GPL-3.0 repo ([repo](https://github.com/FoloToy/folotoy-server-self-hosting)); LLMs via OpenAI format APIs, TTS includes ElevenLabs ([docs](https://docs.folotoy.com/docs/integrations/use-your-own-api)). Server source not visible. Brand carries the Kumma incident |
| W8 | BubblePal (Haivivi) | not found | clip on pendant | $149, 200,000 units ([MIT Technology Review, 7 Oct 2025](https://www.technologyreview.com/2025/10/07/1125191/)) | not found | DeepSeek (same source) | No module sold to other brands: not found |
| W9 | Shenzhen ODM full stack (AIbottoyhub and nine others) ([EIN Presswire, 4 Nov 2026, paid release](https://www.einpresswire.com/article/954331270/ten-chinese-factories-now-deliver-full-stack-custom-ai-companion-toys-from-llm-to-packaging)) | varies | varies | NRE: mould from US$10,000, Tuya SDK build US$12,000, branded app from US$14,000; samples US$350 to 400 in 25 to 30 days, moulds 40 to 50 days (PUBLISHED in a paid release; treat as marketing) | varies | Shenzhen ATR picks Gemini or ChatGPT for the West; Sonora runs supplier regional clouds | Only if the contract assigns firmware, keys, endpoints and app to us; EmotiToy mentions "Buyer-owned AI integration" with no detail ([EmotiToy](https://emotitoy.com/ai-plush-toy-manufacturer)); AItoyplays asks buyers to set "platform and data ownership" ([AItoyplays](https://www.aitoyplays.com)) |

Pattern: none of W1 to W6 names a chip or offers a custom server endpoint;
certification claims vary between listings and are unverifiable without
reports. One listing says outright that it may not meet domestic standards.

---

## 3. Xiaozhi deep dive

### 3.1 What it is

| Item | Finding | Source |
|---|---|---|
| Firmware | `78/xiaozhi-esp32`: MIT licence, "allowing anyone to use it for free, including for commercial purposes"; 34.3k stars, 8.3k forks, 1,267 commits on main, 652 open issues, 81 open PRs; 138 board directories and 171 release variants; ESP32, C3, C5, C6, S3, P4; needs ESP-IDF v6.0.1 or later | [repo](https://github.com/78/xiaozhi-esp32) |
| Default cloud | "connects to the official xiaozhi.me server by default"; free personal access to the Qwen real time model | [repo](https://github.com/78/xiaozhi-esp32) |
| Transport | WebSocket, or MQTT for control plus UDP for audio | [websocket.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/websocket.md), [mqtt-udp.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/mqtt-udp.md) |
| Audio | Opus, mono, 16 kHz up, typically 60 ms frames; server may send 24 kHz down | [websocket.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/websocket.md) |
| Handshake | headers `Authorization: Bearer <token>`, `Protocol-Version`, `Device-Id` (the MAC address), `Client-Id` (UUID); JSON `hello` with features (mcp, aec) and audio params; 10 second timeout | websocket.md |
| Messages | device: `listen` (start, stop, detect; auto, manual, realtime), `abort`, `mcp`; server: `stt`, `llm` (emotion, text), `tts` (start, sentence_start, stop), `mcp` tool calls, `system` (reboot), `alert` | websocket.md |
| Bootstrap | device POSTs to an OTA endpoint and receives `websocket {url, token}` or `mqtt {endpoint, client_id, username, password}`, `firmware {version, url}`, `activation {code, challenge}`, `server_time`. The device reports MAC, chip, partition table, app ELF hash and board info including **Wi-Fi SSID, RSSI, channel and IP** | [ota.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/ota.md) |
| Activation | device shows or speaks a six digit code which the user binds in the service console (example message names xiaozhi.me); v2 adds an HMAC-SHA256 proof over a challenge | ota.md |
| Custom server | firmware uses a saved `wifi.ota_url` if valid, else Kconfig `CONFIG_OTA_URL` | ota.md |
| Wake word | ESP-SR offline wake word, customisable | repo |
| Device control | device side MCP (speaker, LED, servo, GPIO) and cloud side MCP (smart home, desktop, email, search) | repo |
| Servers | xinnan-tech (Python, MIT, about 11.5k stars), joey-zhou (Java), two Go servers | repo |

### 3.2 Licensing

- Firmware: MIT. Commercial use, modification and closed distribution are
  allowed; we must keep the copyright and licence notice in the distributed
  firmware or its documentation.
- The voice front end and wake word come from ESP-SR / ESP-ADF / ESP-Skainet,
  under the "ESPRESSIF MIT License", which grants use only "on all ESPRESSIF
  SYSTEMS products" ([esp-sr LICENSE](https://github.com/espressif/esp-sr/blob/master/LICENSE)). This ties us to Espressif silicon; it is fine for an ESP32-S3 product.
- Custom wake word ("Hey Pebble"): Espressif charges a one time fee with no per
  device royalty; a customer supplied data set needs more than 500 speakers,
  at least 100 of them children, and training takes 2 to 3 weeks
  ([ESP-SR docs](https://docs.espressif.com/projects/esp-sr/en/latest/esp32s3/wake_word_engine/ESP_Wake_Words_Customization.html)). Fee amount: not found. With push to talk we do not need one.
- xinnan-tech server: MIT. FoloToy self host config: GPL-3.0 (config only).

### 3.3 Code quality and activity

Strong signals: very wide adoption (34.3k stars), dozens of vendors shipping
boards for it (M5Stack StackChan ships running it, [docs](https://docs.m5stack.com/en/app/StackChan)),
recent hardening noted on the repo page (MQTT and BluFi crypto moved to PSA
Crypto; audio pipeline concurrency and MQTT/UDP packet validation hardened).
Weak signals: 652 open issues, a release tag (v6.1) with a known C3 Wi-Fi init
failure (issue #2344) where the page tells users to track a branch instead,
no formal release notes on the GitHub page, documentation partly in Chinese.
Our view: good enough as a base to fork and pin; not something to track
upstream blindly.

### 3.4 Security posture (as documented, and what that implies)

| Area | Documented behaviour | Risk for a children's toy |
|---|---|---|
| Firmware update authenticity | OTA response "defines no separate downloaded-image checksum/signature field"; the image is validated by ESP-IDF before boot ([ota.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/ota.md)) | ESP-IDF image validation checks integrity; authenticity needs Secure Boot v2 and signed images, which the docs do not require. Whoever controls the OTA URL controls the toy |
| Transport encryption | websocket.md does not state a TLS requirement; MQTT "supports TLS/SSL (port 8883)" without saying it is enforced | Plain `ws://` or MQTT without TLS would expose the child's audio. A community BK7258 plush project used plaintext MQTT to a .com.cn broker ([gitea](https://gitea.com/changeeon/bk7258)) |
| UDP audio | AES-CTR, key and nonce delivered in the MQTT hello; no MAC or tag mentioned ([mqtt-udp.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/mqtt-udp.md)) | Confidentiality only, no integrity; key secrecy depends on MQTT TLS. Prefer WebSocket over TLS only |
| Device identity | `Device-Id` is the MAC; `Client-Id` is a UUID reset on NVS erase; activation by six digit code | Weak identity; no per device certificate. Under PSTI a universal default credential is banned; a per device token issued at pairing is needed |
| Telemetry | Bootstrap POST includes Wi-Fi SSID, IP, MAC and more | More data than we need; SSID can reveal a home. Minimise |
| Production readiness of servers | xinnan-tech: "本项目功能未完善，且未通过网络安全测评，请勿在生产环境中使用" (incomplete, has not passed a cybersecurity assessment, do not use in production) ([repo](https://github.com/xinnan-tech/xiaozhi-esp32-server)) | Do not deploy it. Use it only to read the protocol |
| Default data routing | xiaozhi.me, Qwen model; the server's ASR/TTS lists are mostly Chinese clouds (Volcengine, iFlytek, Tencent, Alibaba, Baidu); Claude, ElevenLabs and Deepgram are not listed | Out of the box, a child's voice would go to a third party cloud we do not control |

### 3.5 Commercial suitability

Suitable as the base of a commercial product **if we fork it and own the whole
server side.** The licence allows it, the hardware ecosystem is large, and the
protocol is small enough (one hello, listen, stt, tts, abort, mcp) to
reimplement in our own gateway. It is not suitable as a hosted service
(xiaozhi.me) or with its community server in production.

### 3.6 Exactly what we would change to route everything to our servers

Firmware (our fork, pinned to a known good commit):

1. Set `CONFIG_OTA_URL` to our bootstrap endpoint; delete the xiaozhi.me
   defaults, activation strings and any hard coded hosts; refuse a saved
   `wifi.ota_url` that is not on our domain.
2. Compile out the MQTT plus UDP path. WebSocket over TLS only, with our CA
   pinned (no general CA bundle).
3. Turn on Secure Boot v2, flash encryption and NVS encryption; sign every OTA
   image with our offline key; enable anti rollback. The bootstrap `firmware`
   object then points only at our signed images.
4. Replace MAC plus UUID identity with a per device credential written at the
   factory (a device certificate or a unique secret, ideally held in the
   ESP32-S3's digital signature peripheral); exchange it at pairing for a
   short lived token minted by our API.
5. Replace the six digit xiaozhi.me activation with parent app pairing. SoftAP
   provisioning works from a web app; BLE provisioning would need Web
   Bluetooth, which iOS Safari does not offer (UNVERIFIED in this pass).
6. Strip bootstrap telemetry to firmware version, board revision and a battery
   reading. No SSID, no IP.
7. Default to push to talk (squeeze a paw). Remove or disable wake word. Wire
   the recording LED in hardware to the microphone power rail, plus a physical
   microphone switch, so firmware cannot listen silently (Children's code
   standard 14).
8. Cut device side MCP down to: play asset, volume, LED pattern, battery
   status. Disable cloud side MCP entirely.
9. Add what Xiaozhi lacks for mode 1: an offline audio cache in flash or
   microSD, an NFC reader for character cards, and a scheduled sync of content
   packs from our API (new code).
10. Add a remote mode switch and kill switch in the bootstrap response
    (section 5), honoured even offline (fall back to cached mode 1 audio).

Server side: write our own gateway that speaks the Xiaozhi WebSocket protocol
(section 5). Use the xinnan-tech server as a protocol reference only. LLM,
STT and TTS providers become ours: Claude, ElevenLabs Scribe or Deepgram, and
ElevenLabs voices.

---

## 4. Four implementation approaches

### 4.1 What each route is

- **A. Phone app plus Bluetooth speaker in the plush.** A small certified
  Bluetooth speaker (with a paw button) sits in a pouch; our existing web app
  on the parent's phone plays curated audio through it. Note: the ESP32-S3 has
  BLE only and no Bluetooth Classic, so a standard A2DP speaker uses a
  different chip ([Espressif](https://www.espressif.com/en/products/socs/esp32-s3)).
  Bluetooth speaker module prices: not found in this pass.
- **B. Existing white label AI voice module.** Rows W1 to W7.
- **C. Custom ESP32-S3 module on a reference design**, running our Xiaozhi fork
  and our backend.
- **D. Fully outsourced ODM**: they design, make and cloud host (row W9).

### 4.2 Comparison

Costs are ESTIMATE unless tagged. Day rates are not assumed; dev effort is in
engineer weeks so it can be costed against whoever builds it.

| | A. Phone + BT speaker | B. White label module | C. Own ESP32-S3 + own backend | D. Outsourced ODM |
|---|---|---|---|---|
| Dev cost | 2 to 4 engineer weeks in our app (audio queue, paw button via media keys, parent confirmed rewards). ESTIMATE | 1 to 3 weeks of integration on their app; little we can change. ESTIMATE | 15 to 23 engineer weeks (firmware fork and hardening 6 to 10, gateway 4 to 6, pairing and parent controls 3 to 4, OTA and fleet 2 to 3) plus PCB and EMS NRE about £8k to £25k, anchored on AIbottoyhub's US$10k to 14k figures (row W9). ESTIMATE | NRE US$10k to 14k+ (PUBLISHED in a paid release, W9) plus our app work if they host |
| Unit electronics | Off the shelf speaker; price not found | US$22.50 to 60 (PUBLISHED, W1 to W5) | About £10 to £18 at 1,000 (module £3.21 PUBLISHED at 650; codecs, amp, PMIC, mics about £3 to £5; 1,500 mAh cell with protection about £2 to £3; speaker £0.50 to £1; PCB and assembly £2 to £4; pod £1 to £2, all ESTIMATE). Cross check: complete retail voice boards sell at US$12.9 (C14) and US$23.02 (C15) | Unknown until quoted; similar to B plus margin |
| Running cost a month per child | Mode 1 only: pennies (audio hosting) | Vendor fees, e.g. FoloToy $4.9 a month (W7); otherwise not published | Mode 1 pennies; mode 2 about $0.20 to $1.10; mode 3 about $3 to $19 on Haiku 5.5 (section 4.3) | Their cloud fee; not published |
| Time to first sale | 6 to 10 weeks. ESTIMATE | 3 to 4 months. ESTIMATE | 6 to 9 months (prototype 6 to 8 weeks, two PCB rounds 3 to 4 months, certification 6 to 8 weeks, production 6 to 8 weeks). ESTIMATE | 4 to 6 months (samples 25 to 30 days, moulds 40 to 50 days, PUBLISHED W9, plus certification). ESTIMATE |
| Control of the nine items | Models yes, safeguarding yes, content yes, voices yes, parent accounts yes, data yes, billing yes, firmware n/a (speaker vendor's, trivial), behaviour partly (limited by the phone) | Models no, safeguarding no, content partial, voices no, accounts no (their app), data no, billing partial, firmware no, behaviour no | All nine, if we build them | Contract dependent; by default most sit with the ODM |
| Safeguarding | Good for content; but a phone is in or near the child's hands | Poor: their model, their filters (Kumma precedent) | Strongest: our rails, verifier, kill switch, parent controls | Weak unless we supply the model layer |
| Data protection | Best: no microphone in the plush | Poor: audio to vendor clouds, often in China | Good if designed to standard 14; we are controller and carry the risk | Poor by default (supplier regional clouds) |
| Certification burden | Radio still applies to the toy (pre certified speaker helps but does not certify the toy); EN 71, EN 62115, battery; PSTI applicability to a Bluetooth only toy UNVERIFIED | Same toy testing as C; supplier claims unverifiable | Full stack: RED/UKCA, EN 62115, EN 71, battery, PSTI, EN 18031 on the CE route, DPIA | ODM may provide reports; we are still the manufacturer of record |
| Main risk | Breaks the screen free promise; iOS limits on web audio and buttons; pairing friction | Lock in, data routing, reputational | Execution and schedule; we own every security failure | Lock in, hidden cloud, IP and data ownership |

### 4.3 Running cost per child (ESTIMATE, prices PUBLISHED and dated 7 Dec 2026)

Prices used:
- Claude Haiku 5.5 (prompts up to 100k tokens): $0.10 input, $0.01 cache hit,
  $0.50 output per million tokens; Sonnet 5.5: $2, $0.10, $10; Fable 5.1: $10,
  $0.25, $50 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)).
- ElevenLabs Flash text to speech $0.04 per 1,000 characters; v3 and
  Multilingual v2 $0.08; Scribe v2 Realtime $0.22 per hour
  ([ElevenLabs API pricing](https://elevenlabs.io/pricing/api)).
- Deepgram Nova-3 streaming $0.0048 a minute (promotional, was $0.0077)
  ([Deepgram](https://deepgram.com/pricing)).

Assumptions for one conversation minute (mode 3): the child speaks about 18 s,
the plush about 30 s; plush speech at 150 words a minute is 75 words, about
410 characters; 4 turns a minute; each turn sends 3,000 input tokens (2,500
cached rails and context, 500 new) and returns 100 tokens; a safety verifier
call on Haiku per turn sends 800 tokens (600 cached, 200 new) and returns 10.

| Line | Working | Cost per minute |
|---|---|---|
| STT (Scribe v2 Realtime, whole minute billed, conservative) | $0.22 / 60 | $0.00367 |
| Claude Haiku 5.5 reply | (500 x 0.10 + 2,500 x 0.01 + 100 x 0.50) / 1M = $0.000125 a turn | |
| Haiku verifier | (200 x 0.10 + 600 x 0.01 + 10 x 0.50) / 1M = $0.000031 a turn | |
| Claude total, 4 turns | 4 x $0.000156 | $0.00062 |
| TTS (Flash) | 0.41 x $0.04 | $0.0164 |
| **Total, Haiku 5.5** | | **$0.0207** |
| Same with Sonnet 5.5 replies | reply (500 x 2 + 2,500 x 0.10 + 100 x 10) / 1M = $0.00225 a turn; 4 x ($0.00225 + $0.000031) = $0.00913 | **$0.0292** |
| Same with Fable 5.1 replies (DiGi's default) | reply (500 x 10 + 2,500 x 0.25 + 100 x 50) / 1M = $0.010625 a turn; 4 x ($0.010625 + $0.000031) = $0.0426 | **$0.0627** |

Cache writes (first turn of a session, 2,500 x $0.125 / 1M = $0.0003 on Haiku)
are ignored as negligible.

| Use a day (30 days) | Haiku 5.5 | Sonnet 5.5 | Fable 5.1 |
|---|---|---|---|
| 5 minutes (150 min) | $3.11 | $4.38 | $9.41 |
| 15 minutes (450 min) | $9.32 | $13.14 | $28.22 |
| 30 minutes (900 min) | $18.63 | $26.28 | $56.43 |

Text to speech is about 80 percent of the Haiku figure. Caching common
character lines as pre rendered audio is the main lever.

Comparisons (not our stack, for scale): Gemini 4 Live lists $0.005 a minute of
audio in and $0.018 a minute out ([Google AI Studio pricing](https://aistudio.google.com/docs/pricing)),
so about $0.014 for the same minute, but with Google's model and voices, not
Claude or ElevenLabs. ElevenLabs' own agent "Speech Engine" is $0.08 a minute
plus LLM tokens; Deepgram's Voice Agent with our own LLM and TTS is $0.050 a
minute. OpenAI gpt-realtime-2.1-mini is $10 per million audio input tokens and
$20 output ([OpenAI pricing](https://developers.openai.com/api/docs/pricing));
a per minute figure is not printed there, so it is not computed here.

**Mode 2** (ESTIMATE): 20 short utterances a day of 5 s each is about 50
minutes a month of STT, $0.18. Deterministic matching costs nothing; a Haiku
fallback on half of them (150 calls a month at about $0.000043 each) is under
$0.01. If every reply is pre rendered audio, TTS is $0; if half are generated
at 150 characters, 22,500 characters x $0.04 / 1,000 = $0.90. Total **about
$0.19 to $1.09 a month**.

**Mode 1** (ESTIMATE): a 10 minute story is about 1,500 words, about 8,250
characters; voicing it once on v3 costs 8.25 x $0.08 = **$0.66**, shared by
every child. A library of 100 stories in 5 character voices is about $330 one
off. Delivery as Opus at 24 kbps is 1.8 MB per 10 minutes; hosting and egress
prices were not looked up in this pass, so per child delivery is not costed
beyond "small".

### 4.4 Latency (ESTIMATE)

End of speech detection on the device or server 300 to 500 ms; Scribe v2
Realtime median about 150 ms to a committed transcript; Claude Haiku time to
first token not published (UNVERIFIED, typically a few hundred ms); ElevenLabs
Flash v2.5 median about 100 ms "excluding application & network latency"
([ElevenLabs models](https://elevenlabs.io/docs/overview/models)); plus two
network legs and 60 ms Opus framing. Sum: **about 1.0 to 1.8 s** to first
audio. Mode 2 with pre rendered replies is faster (no LLM, no TTS). ElatoAI
claims "<2-3s round-trip globally" on ESP32 with realtime APIs and notes "No
speech interruption detection on ESP32" ([repo](https://github.com/akdeb/ElatoAI)).

### 4.5 Other open voice stacks considered

| Stack | Licence and status | Relevance |
|---|---|---|
| ElatoAI ([repo](https://github.com/akdeb/ElatoAI)) | MIT, about 2.1k stars; ESP32-S3 firmware plus Deno or Cloudflare edge server plus Supabase plus Next.js on Vercel | Closest to our own stack; supports OpenAI Realtime, Gemini Live, ElevenLabs agents, Grok, and STT to LLM to TTS pipelines. Useful reference for the gateway; Claude not listed |
| LiveKit ESP32 SDK ([repo](https://github.com/livekit/client-sdk-esp32)) | Apache-2.0, "Developer Preview ... not ready for production use"; ESP32-S3 and P4 | WebRTC to LiveKit Agents, which can host our own pipeline; preview status is a risk |
| Pipecat ESP32 ([repo](https://github.com/pipecat-ai/pipecat-esp32)) | MIT, 116 stars; tested on BOX-3 and CoreS3 | WebRTC client to a Pipecat bot; small project |
| OpenAI realtime embedded SDK ([repo](https://github.com/openai/openai-realtime-embedded)) | MIT | Tied to OpenAI's realtime models |
| Home Assistant Voice / ESPHome ([HA](https://www.home-assistant.io/voice-pe/)) | open, Wyoming STT, any LLM agent | Built for home automation, mains powered |
| Espressif ESP Private Agents ([blog, 9 Dec 2025](https://developer.espressif.com/blog/2025/12/annoucing_esp_private_agents_platform/)) | runs on AWS Fargate plus Amazon Bedrock, deployable in our own AWS account; devices VoCat, S3-Box, CoreS3 | Bedrock hosts Claude, so this could host our model in our account (our inference, UNVERIFIED) |
| Willow | not checked in this pass (search allowance exhausted) | not found |

---

### 4.6 Scores (1 poor to 5 best)

| Criterion | A | B | C | D |
|---|---|---|---|---|
| Dev cost | 5 | 4 | 2 | 3 |
| Unit BOM | 4 | 3 | 4 | 3 |
| Running cost | 5 | 3 | 4 | 2 |
| Time to market | 5 | 4 | 2 | 4 |
| Control of the nine items | 4 | 1 | 5 | 2 |
| Safeguarding | 3 | 1 | 5 | 2 |
| Data protection | 4 | 1 | 4 | 1 |
| Certification burden | 4 | 2 | 2 | 3 |
| Risk | 3 | 1 | 3 | 2 |
| Fit to the brief (screen free, plush stands alone) | 2 | 4 | 5 | 4 |
| **Total (out of 50)** | **39** | **24** | **36** | **26** |
| **Weighted (control, safeguarding, data, fit counted twice; out of 70)** | **52** | **31** | **55** | **35** |

Unweighted, A wins on cost and speed. Weighted for what Guided Childhood says
it stands for, C wins. B and D lose under every weighting because they give
away the model, the child's audio and the firmware keys.

### 4.7 Recommended sequence

1. **Now to February 2027: prove demand without hardware risk.** Demand test
   per the strategy synthesis (pre orders or waitlist). In parallel, 20 lab
   prototypes on ESP-VoCat (C2, $69.95 each) running our Xiaozhi fork against
   a minimal gateway, mode 1 only, tested by our own families. Prototypes
   handed to outside families may count as supply under product safety law;
   take advice before that (UNVERIFIED).
2. **March to September 2027: route C hardware, mode 1 at launch.** Own PCB on
   WROOM-1-N16R8, removable electronics pod, NFC character cards, push to talk
   paw. Decision for Justin: fit the microphones now with a physical switch
   and firmware gate (avoids a second board and a second round of testing
   later) or leave them off for v1 (simplest privacy story). Our lean: fit
   them, hardware off by default, disclosed on the box.
3. **After launch, behind a new decision: mode 2** (routine steps, quiz
   answers, "what is this?" from a curated knowledge base), parent opt in,
   DPIA first, pre rendered replies wherever possible, deterministic matching
   before any model.
4. **Mode 3 not planned.** Revisit only with independent evaluation, the UK
   call for evidence response on AI toys, and the EU AI Act Art 5 guidance in
   view.
5. **Fallback:** if hardware money is not committed by spring 2027, ship route
   A in mode 1 as a plush with a pocket speaker driven from the parent's phone,
   and say plainly that it needs the phone.

---

## 5. Reference architecture (route C)

```
 PLUSH (ESP32-S3 pod)                         GUIDED CHILDHOOD CLOUD
 ┌───────────────────────────┐   WSS (TLS,   ┌──────────────────────────────────┐
 │ Xiaozhi fork, Secure Boot │   pinned CA)  │ Voice gateway (long lived WS)    │
 │ v2, flash encryption,     │──────────────▶│ Node/TS service in a UK/EU region│
 │ signed OTA, per device    │◀──────────────│ (Fly.io / Cloud Run / ECS class) │
 │ credential                │  Opus 16k up  │  ├ mode router (1 / 2 / 3)       │
 │ push to talk paw, LED     │  Opus 24k down│  ├ kill switch + quiet hours     │
 │ wired to mic power, mic   │               │  ├ STT: ElevenLabs Scribe v2 RT  │
 │ switch, NFC reader,       │               │  │   or Deepgram Nova-3          │
 │ offline audio cache       │               │  ├ Mode 2: grammar matcher, then │
 └─────────────┬─────────────┘               │  │   Claude Haiku as JSON intent │
               │ HTTPS bootstrap             │  │   classifier, answers from    │
               ▼                             │  │   curated KB, pre rendered    │
 ┌───────────────────────────┐               │  │   audio first                 │
 │ Our API on Vercel         │◀─────────────▶│  ├ Mode 3: Claude (PLUSH_MODEL   │
 │ /device/bootstrap         │  service auth │  │   env var), rails, then a     │
 │ /device/pair  /content    │               │  │   verifier (blocklist + Haiku │
 │ /ota/manifest  /events    │               │  │   check) before any audio     │
 │ Stripe entitlement check  │               │  └ TTS: ElevenLabs Flash with    │
 └─────────────┬─────────────┘               │      each character's voice ID   │
               ▼                             └──────────────────────────────────┘
 ┌───────────────────────────┐
 │ Supabase (RLS)            │   Parent app (existing Next.js): pair device,
 │ devices, device_tokens,   │   choose mode, content packs, quiet hours,
 │ content_packs, audio in   │   daily minutes, confirm rewards, read
 │ Storage, plush_events,    │   transcripts (modes 2 and 3 only), delete data
 │ safety_events, transcripts│
 └───────────────────────────┘
```

Component notes:

- **Device.** Firmware changes as in section 3.6. Push to talk only. The LED
  shows whenever the microphone has power. Offline: plays cached mode 1 audio
  and queues events.
- **Bootstrap and pairing.** The device calls `/device/bootstrap` with its
  factory credential; our API (Vercel, Supabase) returns the gateway URL, a
  short lived token, the device's allowed mode, the kill switch state, the
  content pack manifest and the OTA manifest. Pairing is started from the
  parent app (SoftAP page or QR), binding device to family in Supabase.
- **Gateway outside Vercel.** Vercel functions are not built to hold long lived
  WebSocket servers (UNVERIFIED in this pass; check Vercel's current docs), so
  the realtime gateway runs as a small separate service. It holds no secrets
  beyond provider keys and a service token for our API.
- **Mode 1 (no live AI).** Audio is generated once on the parent side with
  ElevenLabs (stories, routine prompts, quizzes), stored in Supabase Storage,
  pushed as packs. Triggered by button or NFC card. Rewards: the plush plays
  "well done" only after a parent confirms the job in the app, which writes a
  `plush_events` row the device picks up. No microphone data at all.
- **Mode 2 (constrained).** STT, then a fixed grammar per activity (routine
  step names, quiz options). Only unmatched utterances go to Claude Haiku as a
  classifier that must return one of a closed list of intents in JSON; it never
  writes the reply. Replies come from curated rows (the `scripts` table
  pattern), pre rendered where possible. "What is this?" answers come only from
  an approved knowledge base with provenance (the Migration 108 rule).
- **Mode 3 (open, not recommended now).** Claude with DiGi style rails, short
  answers, no persona claims of being alive or a friend who keeps secrets,
  reminders that it is a toy (California SB 243 style), topic allow list, and a
  second pass verifier before text reaches TTS. A disclosure that suggests harm
  never gets an improvised answer: a fixed safe line plus a parent alert.
- **Logging and retention (proposal for the DPIA).** No raw audio stored by
  default. Mode 2 and 3 transcripts kept 30 days, visible to the parent, then
  deleted; safety events kept longer under a written policy. Provider settings
  for zero retention to be confirmed per vendor (not checked in this pass).
- **OTA.** Signed images in storage; staged rollout 1 percent, 10 percent,
  100 percent; anti rollback; the published PSTI support period drives how
  long we keep signing.
- **Kill switch.** Three levels in the bootstrap and gateway config: global,
  per mode, per device. Off means the gateway refuses mic sessions and the
  device falls back to mode 1 cache; a firmware flag can disable the
  microphone path until the next signed update.
- **Codebase rule.** Mode 1 keeps `scripts/check-child-has-no-model.mjs` green.
  Mode 2 with a model classifier, and mode 3, would need the guard extended to
  the gateway and a written decision, as THE-STORY says.

---

## 6. Compliance, security and battery notes

### 6.1 What applies in the UK (all seen 7 Dec 2026)

- **Radio Equipment Regulations 2017** ([legislation](https://www.legislation.gov.uk/uksi/2017/1206/contents); [GB guidance, updated 16 Dec 2025](https://www.gov.uk/government/publications/radio-equipment-regulations-2017/radio-equipment-regulations-2017-great-britain)): safety, EMC and spectrum. CE recognition in GB extended indefinitely from 1 Oct 2024, toys included ([gov.uk](https://www.gov.uk/guidance/placing-manufactured-goods-on-the-market-in-great-britain)).
- **EU RED cybersecurity (Delegated Regulation 2022/30)**, applying since 1 Aug 2025; Art 3.3(e) privacy covers toys even when not internet connected. GB did not adopt it, but the GB factsheet says a **CE marked** product placed in GB from 1 Aug 2025 must meet it ([factsheet](https://www.gov.uk/government/publications/radio-equipment-regulations-2017/regulation-eu-202230-factsheet)). So a UKCA route avoids it for GB; a CE route does not. It is repealed from 11 Dec 2027 by Delegated Regulation (EU) 2026/339 as the Cyber Resilience Act takes over ([EUR-Lex](https://eur-lex.europa.eu/eli/reg_del/2026/339/oj/eng)).
- **EN 18031-1/-2/-3** cited in the OJ by Implementing Decision (EU) 2025/138 ([EUR-Lex](https://eur-lex.europa.eu/eli/dec_impl/2025/138/oj/eng)); no presumption of conformity where users can skip setting a password, and for toy categories in EN 18031-2 only if parental access control is ensured ([Intertek, 3 Feb 2025](https://intertek.se/kunskapsbank/blogg/new-series-of-cyber-security-standards-now-harmonised-with-red-article-33)). Otherwise a notified body is needed.
- **PSTI** (in force 29 Apr 2024): no universal default passwords, a published vulnerability reporting route, a published minimum support period, and a statement of compliance ([gov.uk](https://www.gov.uk/guidance/regulations-consumer-connectable-product-security); [SI 2023/1007](https://www.legislation.gov.uk/uksi/2023/1007/contents)). Penalty figures UNVERIFIED in this pass.
- **EU Cyber Resilience Act**: reporting from 11 Sep 2026, everything else 11 Dec 2027 ([Commission](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)). Whether connected toys are an "important product" class: UNVERIFIED.
- **Toys**: Toys (Safety) Regulations 2011; EN IEC 62115:2020+A11:2020 is the designated electric toy standard in GB ([notice 0093/23](https://assets.publishing.service.gov.uk/media/655c9e18544aea000dfb31b5/ds-0093-23-toys-notice.pdf)); EN 71-1/-2/-3. Button cells: tool to open, warnings, PAS 7055:2025 ([gov.uk](https://www.gov.uk/guidance/using-button-and-coin-batteries)); avoid button cells entirely in our design. UK toy safety call for evidence (6 Jul to 6 Oct 2026) explicitly covers AI enabled and connected toys; no response published ([gov.uk](https://www.gov.uk/government/calls-for-evidence/toys-safety-regulations-call-for-evidence/toys-safety-regulations-call-for-evidence)).
- **New EU Toy Safety Regulation (EU) 2025/2509**: in force 1 Jan 2026, applies 1 Aug 2030, digital product passport by QR code; cyber, privacy and AI hazards left to other laws ([EUR-Lex](https://eur-lex.europa.eu/eli/reg/2025/2509/oj)).
- **Batteries**: IEC 62133-2; UN38.3 test summary required since 1 Jan 2020 ([PHMSA](https://www.phmsa.dot.gov/training/hazmat/new-un-requirement-test-summaries)). EU Battery Regulation Art 11 removability from 18 Feb 2027, with commercially available tools allowed ([guidelines](https://eur-lex.europa.eu/eli/C/2025/214/oj/eng)); toy exemption UNVERIFIED.
- **Data protection**: ICO Children's code standard 14 on connected toys: responsibility cannot be outsourced to a cloud or AI provider, privacy information before purchase and on the packaging, a light when recording, nothing collected in listening mode, a way to use the toy unconnected ([ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/14-connected-toys-and-devices/)); a sample connected toy DPIA ([ICO](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/dpia-tools/connected-toy/)). Data (Use and Access) Act 2025 s.81 children's higher protection duty ([legislation](https://www.legislation.gov.uk/ukpga/2025/18/section/81)), commenced 5 Feb 2026 per [RPC](https://www.rpclegal.com/snapshots/data-protection/spring-2026/the-data-use-and-access-act-2025-commencement-update/).
- **EU AI Act** (if selling in the EU): Art 5 prohibitions from 2 Feb 2025, with the Commission's guidelines using an AI toy as an example of exploiting children's vulnerability ([Arthur Cox](https://www.arthurcox.com/knowledge/the-eu-commission-guidelines-on-prohibited-ai-practices/)); Art 50 transparency from 2 Aug 2026 ([Goodwin](https://www.goodwinlaw.com/en/insights/publications/2026/08/alerts-technology-dpc-eu-ai-act-transparency-obligations-now-in-force)).

### 6.2 What a module's certification covers, and what our toy still needs

| Covered by a pre certified module (if its reports cover our bands and antenna) | Still needed for our finished toy |
|---|---|
| Module radio test reports (EN 300 328) under its tested antenna and power | Radiated spurious emissions and EMC (EN 301 489-1/-17) on the whole toy |
| Module level EMC and RF exposure data the host can reuse | RF exposure (EN 62479 or EN 62311) for a toy held against the body |
| | Electrical safety (EN 62368-1 and/or EN 62115) |
| | EN 71-1/-2/-3 with the pod sewn or zipped inside the plush; temperature while charging |
| | IEC 62133-2 and UN38.3 for our battery pack (or the cell supplier's reports) |
| | EN 18031-1/-2 on the CE route: parental access control, no skippable password, secure updates, secure storage, secure comms |
| | PSTI statement of compliance, vulnerability disclosure policy, support period |
| | DPIA, privacy information on the box, recording light, off switch |
| | Technical file, UKCA or CE declaration of conformity |

Source for "no modular approval under RED; the integrator becomes the
manufacturer": [Microchip](https://www.microchip.com/red); host integration
guidance: [TUV SUD](https://tuvsud.com/en/knowledge-hub/articles/wireless-module-integration-understanding-global-regulatory-requirements).

### 6.3 Battery life, standby, charging, heat (ESTIMATE unless tagged)

Published currents (ESP32-S3-WROOM-1 datasheet v1.8 at 3.3 V): Wi-Fi transmit
peak 285 to 355 mA, receive 95 mA, modem sleep 66 to 92 mA at 240 MHz, light
sleep 240 µA, deep sleep 7 to 8 µA ([datasheet](https://documentation.espressif.com/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf)).
Light sleep with Wi-Fi connected: 2.45 mA at DTIM1, 0.93 mA at DTIM10
([ESP-IDF low power Wi-Fi](https://docs.espressif.com/projects/esp-idf/en/latest/esp32s3/api-guides/low-power-mode/low-power-mode-wifi.html)).
Seeed measured the XIAO ESP32S3 Sense at about 100 mA with Wi-Fi active
(UNVERIFIED page reference via our sub research). Curio's plush lists "12-16
hours of continuous play" and turns off after 10 minutes idle
([Curio FAQ](https://heycurio.com/faq)). No published measurement of always
listening versus push to talk on ESP32-S3 was found.

Working on a 1,500 mAh cell, 80 percent usable (1,200 mAh):

| State | Current assumed | Life |
|---|---|---|
| Talking (Wi-Fi active about 100 mA, amp at child safe volume 50 to 150 mA, codec and mics about 10 mA) | 160 to 260 mA | 1,200 / 260 to 1,200 / 160 = **4.6 to 7.5 hours** |
| Push to talk standby, Wi-Fi associated, DTIM10 (0.93 mA chip plus 1 to 2 mA board) | 2 to 3 mA | 400 to 600 h = **17 to 25 days** |
| Push to talk standby, DTIM1 (2.45 mA plus 1 to 2 mA) | 3.5 to 4.5 mA | 267 to 343 h = **11 to 14 days** |
| Always listening with ESP-SR on the S3 (40 to 90 mA chip, UNVERIFIED, plus 10 mA) | 50 to 100 mA | **12 to 24 hours** |
| Off (deep sleep plus PMIC quiescent) | tens of µA | months |

Typical day, 30 minutes talking and the rest in DTIM10 standby: 0.5 h x 210 mA
= 105 mAh plus 23.5 h x 3 mA = 70.5 mAh, about 175 mAh a day, so **about 7
days per charge**. Always listening needs a separate low power wake chip
(FoloToy's GX8002 pattern) or it will not last a day.

Charging and heat: USB-C, charge at no more than 0.5C (750 mA for 1,500 mAh;
ESP-VoCat's TP4057 charges at 250 mA), NTC thermistor on the cell, and our
recommendation of a **removable electronics pod** that comes out for charging
and so the plush can be washed. That keeps charging heat out of the stuffing
and simplifies EN 71 testing. A published heat in plush test: not found; test
charging with the pod inside the plush against the EN 62115 temperature limits
anyway (clause UNVERIFIED).

---

## 7. Indicative testing budget (UK launch)

From published lab and guide prices: radio €1,000 to 2,000, EMC €500 to 1,200,
EN 71 €500 to 2,000, standards €90 to 250 each ([Compliancegate, updated 1 Jul 2026](https://www.compliancegate.com/ce-marking-cost/));
a battery powered talking toy under EN 71 €2,000 to 5,000 ([Compliancegate, 20 Oct 2025](https://www.compliancegate.com/en-71-toy-safety-lab-testing/));
IEC 62133 with CB certificate $6,000 to 10,000 and UN38.3 $5,000 to 7,000
([Epec](https://www.epectec.com/batteries/battery-pack-certifications.html));
EN 18031 bundled at about €1,500 to 3,000+ in one guide
([ecocomply](https://ecocomply.ai/blog/what-does-ce-marking-cost-for-your-product)).
EN 62115 and FCC prices: not found.

ESTIMATE (assuming €1 = £0.86, $1 = £0.78, rates UNVERIFIED):

| Item | Low | High |
|---|---|---|
| Radio, EMC, safety, RF exposure on the finished toy | £3,000 | £8,000 |
| EN 18031-1/-2 (CE route only) | £3,000 | £12,000 |
| PSTI review | £0 | £3,000 |
| EN 71 + EN 62115 | £2,000 | £6,000 |
| Battery (£0 if the cell supplier's IEC 62133-2 and UN38.3 reports cover our pack) | £0 | £13,000 |
| Standards bought | £1,000 | £2,000 |
| Subtotal | £9,000 | £44,000 |
| Plus 25 percent for retests | **about £11,000** | **about £55,000** |

Legal advice and the DPIA are not included. A UKCA only route that skips EN
18031 brings the low end to about £7,500.

---

## 8. Risks and unknowns

1. **The rule change.** Modes 2 and 3 put a child's voice into our systems and,
   in mode 3, a model in conversation with a four year old. That is a new
   decision for Justin, not an engineering detail.
2. **Precedent risk.** FoloToy Kumma gave sexual content and was pulled after
   PIRG's report (13 Nov 2025) and OpenAI cut its access ([PIRG](https://pirg.org/edfund/media-center/report-age-inappropriate-ai-ending-up-in-toys), [Engadget](https://www.engadget.com/ai/sales-of-a-teddy-bear-were-suspended-because-of-its-sexually-explicit-ai-233127354.html)); Bondu left about 50,000 children's chats readable by any Google sign in ([Malwarebytes, 3 Feb 2026](https://www.malwarebytes.com/blog/news/2026/02/an-ai-plush-toy-exposed-thousands-of-private-chats-with-children)); Miko had an unsecured store of audio replies ([NBC, 12 Feb 2026](https://www.nbcnews.com/tech/security/ai-toy-maker-exposed-thousands-responses-kids-senators-miko-rcna258326)); CloudPets exposed 2.18 million voice recordings in 2017 ([Troy Hunt](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/)). A single incident would damage the parent brand, not just the toy.
3. **Regulatory movement.** UK response to the AI toys call for evidence is
   pending; EU 2022/30 hands over to the CRA on 11 Dec 2027; EU Toy Safety
   Regulation applies from 2030. Design for the stricter future now
   (parental access control, no skippable passwords, signed updates).
4. **Security ownership.** Owning the backend means owning every failure: per
   device credentials, TLS, signed OTA, no stored audio by default, a
   vulnerability disclosure process, and a stated support period we can
   afford to honour.
5. **Upstream dependence.** Xiaozhi moves fast (ESP-IDF 6.0.1+, broken release
   tag noted on its page); we must pin, fork and test our own builds. ESP-SR's
   licence locks us to Espressif chips.
6. **Supply.** The WROOM-1-N16R8 was out of stock at DigiKey UK with an 8 week
   lead time on 7 Dec 2026.
7. **iOS and web app limits.** Our parent app is web. Web Bluetooth on iOS
   Safari and background audio behaviour for route A are UNVERIFIED in this
   pass and could force a small native companion app.
8. **Vercel fit.** A long lived WebSocket gateway probably needs a separate
   host (UNVERIFIED); that adds an operational surface and a data processor.
9. **Provider data terms.** Zero retention options at ElevenLabs, Deepgram and
   Anthropic for children's audio and transcripts were not checked in this
   pass; they must be confirmed before any microphone mode ships.
10. **Cost drift.** Running cost is dominated by text to speech at $0.04 per
    1,000 characters; the Deepgram price used is promotional. Heavy users at
    30 minutes a day in mode 3 cost about $19 a month on Haiku, which a
    subscription must cover.
11. **Heat and washability.** No published data on charging inside plush; the
    removable pod is our mitigation, untested.
12. **Gaps in this research.** Bluetooth speaker module prices, Baidu, Tencent
    and Jieli toy stacks, Willow, Gemini and OpenAI per minute realtime
    equivalents, EN 62115 and FCC test prices: not found in this pass.

---

## Sources (all read 7 December 2026 unless dated otherwise above)

Hardware and firmware: [xiaozhi-esp32](https://github.com/78/xiaozhi-esp32),
[websocket.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/websocket.md),
[mqtt-udp.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/mqtt-udp.md),
[ota.md](https://raw.githubusercontent.com/78/xiaozhi-esp32/main/docs/ota.md),
[xiaozhi-esp32-server](https://github.com/xinnan-tech/xiaozhi-esp32-server),
[ElatoAI](https://github.com/akdeb/ElatoAI),
[LiveKit ESP32](https://github.com/livekit/client-sdk-esp32),
[Pipecat ESP32](https://github.com/pipecat-ai/pipecat-esp32),
[ESP32-S3](https://www.espressif.com/en/products/socs/esp32-s3),
[WROOM-1 datasheet](https://documentation.espressif.com/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf),
[ESP-SR licence](https://github.com/espressif/esp-sr/blob/master/LICENSE),
[ESP Private Agents](https://developer.espressif.com/blog/2025/12/annoucing_esp_private_agents_platform/),
[Home Assistant Voice PE](https://www.home-assistant.io/voice-pe/),
[FoloToy BSP](https://raw.githubusercontent.com/FoloToy/bobo-buddy/main/docs/BSP.md),
plus the board and shop links in section 2.

Prices: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing),
[Claude models overview](https://platform.claude.com/docs/en/about-claude/models/overview),
[ElevenLabs API pricing](https://elevenlabs.io/pricing/api),
[ElevenLabs models](https://elevenlabs.io/docs/overview/models),
[Deepgram pricing](https://deepgram.com/pricing),
[OpenAI pricing](https://developers.openai.com/api/docs/pricing),
[Google AI Studio pricing](https://aistudio.google.com/docs/pricing).

Compliance and incidents: links inline in sections 6, 7 and 8.
