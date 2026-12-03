# Into Design Systems AI Jam — November 2024

- **Date recorded:** Nov 25
- **Learner:** Sai Myo Thu
- **Format:** study note (talk order ကို ခေါင်းစဉ်အလိုက် ပြန်စီထားသည်)
- **My goal for this session:** AI နဲ့ design-system အလုပ်ကို ကိုယ်တိုင် လည်ပတ်နိုင်တဲ့ system အဖြစ် ဘယ်လို တည်ဆောက်ကြလဲ ဆိုတာ ယူရန်

Transcript ထဲက အမည်အချို့က စကားသံပြောင်းပြီး ပေါ်သည်။ ဒီ note မှာ အဓိက နာမည်တွေကို Sil, Marco, Erica, Aletta, Mike လို့ သုံးထားသည်။ Link အချို့က Miro board ပေါ်မှာပဲ ရှိပြီး transcript ထဲမှာ URL မပါ။

---

## ၅ မိနစ်အကျဉ်း

**One-sentence summary:** AI agent တစ်လုံးကို အလုပ်အပ်ရင် အရင်ဆုံး ကိုယ့်စည်းမျဉ်း၊ profile၊ spec ကို စာသားအဖြစ် ရေးထားရမယ်။ Agent က အဲဒီစာသားနဲ့ တိုက်ကြည့်ပြီး လူက အတည်ပြုမှ အလုပ်ဆက်လုပ်တယ်။

### Key takeaways

- **Claim:** Job search ရဲ့ design system က ကိုယ့် skill profile Markdown ဖိုင်ပဲ။
  **Why it matters:** Agent က ဒီဖိုင်နဲ့ ယှဉ်ပြီး တာဝန်ကျတဲ့ အလုပ်၊ မကိုက်တဲ့ အလုပ်၊ သင်ယူစရာ ကွာဟချက်ကို ခွဲပေးတယ်။
  **Evidence:** Erica က profile နဲ့ Into Design Systems job MCP ကို တိုက်ပြီး `to apply` / `check first` / `not a fit` ဆိုပြီး ခွဲပြသည်။ Clio ရာထူးကို ၁၀ မှ ၈ လို့ အမှတ်ပေးပြီး JD မှာ တောင်းတာနဲ့ profile မှာ ရှိတာကို ဇယားနဲ့ ပြသည်။

- **Claim:** Agent က ရှာပေး၊ အဆင့်သတ်မှတ်ပေး၊ dashboard နဲ့ inbox ကို update လုပ်ပေးသည်။ လျှောက်လွှာပို့တာနဲ့ အီးမေးလ်ပို့တာကို လူက လုပ်သည်။
  **Why it matters:** Board တော်တော်များများမှာ AI firewall ရှိတယ်။ ဖတ်ပြီးမှ လျှောက်မှ ကိုက်ညီတဲ့ နေရာကိုပဲ အချိန်ကုန်သည်။
  **Evidence:** Erica က apply မလုပ်စေဘူး။ အီးမေးလ်ကို draft ပဲ လုပ်ခိုင်းပြီး Gmail ထဲ ပြန်ဖတ်မှ ပို့သည်။ Callback rate 20%၊ တစ်ပတ် လျှောက်လွှာ ၁၀–၁၅ ခု၊ အချိန် တစ်ပတ် ၁ နာရီခွဲခန့်။ အလုပ်မရသေးဘူးလို့ ပြောသည်။

- **Claim:** Design system ကျန်းမာရေးကို Markdown ဖိုင်ထဲ မထားဘဲ မြင်နိုင်၊ စစ်နိုင်၊ ပြင်နိုင်တဲ့ နေရာတစ်ခုတည်းမှာ ထားရမယ်။
  **Why it matters:** Token ကုန်တဲ့ မေးခွန်းထပ်မေးတာ၊ Figma / docs / code အချင်းချင်း ကွာဟနေတာကို မျက်စိနဲ့ မြင်မှ ပြင်လို့ရတယ်။
  **Evidence:** Aletta ရဲ့ Chip က live ဖိုင်တွေကို ဖတ်ပြီး gap, drift, gate ကို ပြသည်။ Plan ကို လူက approve လုပ်မှ board ပေါ်တက်ပြီး ပြင်သည်။ လွယ်တဲ့မေးခွန်းကို local model (Qwen) နဲ့ ဖြေသည်။

- **Claim:** Component ကို variant အပြည့် မဆွဲဘဲ rule နဲ့ spec တစ်ခုတည်းကနေ Figma, docs, code ကို ထုတ်သည်။
  **Why it matters:** Radius တစ်ခုပြောင်းရင် variant အားလုံးကို လိုက်ပြင်စရာ မလိုတော့ဘူး။ AI က spec နဲ့ ပြန်စစ်လို့ရလို့ 60–80% deterministic output ကို ကျန်တာ ဖြည့်လို့ရတယ်။
  **Evidence:** Mike နဲ့ Marco က Ember / Harbor brand၊ dark mode၊ focus / quiet rule ကို live ပြသည်။ Figma library တစ်ခုလုံးကို spec ကနေ မိနစ်အနည်းငယ်အတွင်း ရေးသည်။ Meta Asterisk လို code-first system က တစ်ခါတည်း import အောင်သည်။

- **Claim:** နောက်တစ်ဆင့် design-system အလုပ်က button ပြင်နေတာ မဟုတ်ဘဲ brand ရဲ့ logic ကို စည်းမျဉ်းအဖြစ် ပြောင်းတာပဲ။
  **Why it matters:** Brand က JPEG ပို့တယ်။ System team က အဲဒီပုံတစ်ပုံကို အခြေအနေ ၂၀၀ မှာ အလုပ်လုပ်အောင် ပြန်ရေးရတယ်။
  **Evidence:** Mike / Marco အပိတ်မေးခွန်း။ Feature team က custom spec ကို system team ဆီ ပြန်ပို့ပြီး core ထဲ ဝင်အောင် လုပ်တဲ့ လမ်းကြောင်းကို ပြောသည်။

**What changed in my thinking:** Agent ကို ညွှန်ကြားချက် ရှည်ရှည်ပေးနေရင် မပြီးဘူး။ ပြီးအောင် လုပ်တာက profile၊ rule၊ spec လို စစ်လို့ရတဲ့ စာသားတစ်ခု ရှိနေဖို့ပဲ။ အဲဒီစာသား တိုးလာမှ agent က နေ့စဉ် ကိုယ့်အစား ဆုံးဖြတ်ပေးလို့ရတယ်။

---

## ၁။ Into Design Systems က ဘာလဲ

**Timestamp:** အစ

**Idea:** Sil က community ကို ကိုယ့်အိမ်ခန်းထဲက စခဲ့တယ်။ Slide နဲ့ panel ထက် ဥပမာကနေ သင်ချင်လို့ လက်တွေ့ meetup လုပ်တယ်။ လူ ၈၀,၀၀၀ လောက်အထိ ကြီးလာတယ်။ Online meetup အပြင် Spotify, Singapore, Stockholm, Düsseldorf, Helsinki မှာ in-person meetup လည်း လုပ်တယ်။ အားလုံး အခမဲ့။ တစ်ယောက်တည်းလာရင်လည်း နေလို့ရအောင် introvert-friendly ပုံစံ ထားတယ်။ Conference ကို ၆ နှစ် လုပ်ခဲ့ပြီး နောက်တစ်ခုက မတ်လ။

**Example:** Job board က “company of one” လို ကိုယ့်ဘာသာ လည်တယ်။ Featured job ဝယ်လို့ ရလို့ ဝင်ငွေ နည်းနည်းရှိတယ်။ AI agent က အဲဒီ board ရဲ့ CEO လို အလုပ်လုပ်တယ်။ MCP ရှိလို့ Claude Code က နောက်ဆုံးရာထူး စာရင်းယူတာ၊ cron နဲ့ အီးမေးလ်ပို့တာ လုပ်လို့ရတယ်။

**Conference lineup ထဲက မှတ်သားစရာ**

- Atlassian က AI-native design system ဘယ်လို တည်ဆောက်လဲ
- Figma မသုံးဘဲ agentic design system တည်ဆောက်တာ
- Raoul က AI agent တွေနဲ့ design team တစ်ခု လည်ပတ်ပြီး အလုပ်ရဲ့ ၉၀% ခန့်ကို ဖုန်းကနေ စီမံတယ်
- ပြောမယ့်သူတွေထဲ OpenAI, Anthropic, Atlassian, Meta, Bumble, Uber, Netflix, Yahoo ပါတယ်
- Meta က Ernest က Asterisk design system ကို conference မှာ ပြမယ်

**Rule of thumb:** ကုမ္ပဏီကြီးနဲ့ တစ်ယောက်တည်း+AI ရင်ဆိုင်ရတဲ့ ပြဿနာက အတူတူပဲ။ ကုမ္ပဏီကြီးက governance ကြောင့် ပိုနှေးတတ်တယ်။ အသေးက စမ်းသပ်ပြီး အရင်ရွေ့လို့ရတယ်။

**Open question:** Conference site ကို transcript ထဲမှာ `into-design-assistance.com` လို့ ကြားရသည်။ မှန်ကန်တဲ့ နာမည်က Into Design Systems ပဲ။ Link ကို Miro မှာ ပြန်စစ်ပါ။

---

## ၂။ Jam ကို ဘယ်လို တက်ရမလဲ

**Timestamp:** official part မစခင်

**Idea:** ပထမဆုံး Miro board ကို ဖွင့်ရတယ်။ Link က `bit.ly/jamnovember`။ Chat ထဲက မေးခွန်းနဲ့ link က call ပြီးရင် ပျောက်တယ်။ Board က ဆက်ရှိနေမယ်။

**Board ပေါ်မှာ လုပ်ခိုင်းတာ**

- Agentic design အတွေ့အကြုံ အဆင့် (beginner → expert)
- AI ထုတ်ပေးတဲ့ အရည်အသွေး
- Design အလုပ်မှာ အသုံးအများဆုံး tool — Claude Code, Codex, Cursor, Figma, Paper, local LLM, အခြား
- Vibe-coding ရဲ့ အကြီးဆုံး အခက်အခဲ
- နေရာ၊ LinkedIn၊ ကိုယ့် site
- အလုပ်ရှာနေတာ / ခန့်နေတာ
- Resource နဲ့ မေးခွန်းကို chat မဟုတ်ဘဲ board ပေါ် တင်ရန်

**Example:** Sil ရဲ့ agent (Henry) က board ကို ဆွဲပေးတယ်။ Sticky ၃၀၀–၄၀၀ နေရာ ချန်ခိုင်းထားတယ်။ Cursor တွေ ပိတ်လို့ရတဲ့ toggle လည်း board မှာ ရှိတယ်။

---

## ၃။ Erica — အလုပ်ရှာတဲ့ agent

**Timestamp:** ပထမ presentation၊ ၁၅–၂၀ မိနစ် demo

**သူက ဘယ်သူလဲ:** Product design နောက်ခံ၊ design system ၅ နှစ်။ ခရီးထွက်ပြီး နိုင်ငံပြောင်းပြီးမှ အလုပ်ပြန်ရှာနေသူ။ ဧပြီလ conference တုန်းက Claude Code နဲ့ terminal ကို မသုံးဖူးသေးဘူး။ Berlin Zalando meetup မှာ လူ ၂၀၀ ရှေ့ Pitch to Friends လုပ်ခဲ့သူ။

### MCP က ဘာလုပ်ပေးလဲ

**Link:** `jobs.intodesignsystems.com/mcp` (Miro မှာလည်း တင်ထားသည်)

**Tools**

- အလုပ်ရှာ
- အလုပ်တစ်ခုချင်း ဖွင့်
- Hiring stats
- သင်ယူစရာ ရှာ (`find learnings`) — JD နဲ့ ကိုယ့်အသိ ကွာဟချက်အတွက် Into Design Systems resource ဆွဲပေးသည်
- ကုမ္ပဏီစာရင်း

**တပ်ဆင်ပုံ (သူပြတဲ့ အတိုင်း)**

1. Engineering နောက်ခံမလိုအောင် prompt ရှည်မရေးဘဲ link ကို ကူးပြီး `Install this` လို့ ရိုက်သည်။
2. MCP က session စတင်ချိန်မှာ load ဖြစ်လို့ install ပြီးရင် session အသစ် ဖွင့်ရသည်။
3. `MCP` လို့ ပြန်ကြည့်ပြီး `ID job` server ပေါ်လာမှ အဆင်သင့်ဖြစ်သည်။

Demo မှာ ကုမ္ပဏီ၊ profile၊ အီးမေးလ်ကို အတုဒေတာနဲ့ ပြသည်။ နိုဝင်ဘာ ၂၄ ရက် report ထဲက ရာထူးတွေကတော့ MCP က ဆွဲတဲ့ တကယ့် listing လို့ ပြောသည်။

### Skill profile = အလုပ်ရှာတဲ့ design system

Markdown တစ်ဖိုင်။ သူ့တကယ့်ဖိုင်က အကြောင်း ၁၀၀၀ ကြောင်းခန့်။ Demo ဖိုင်က ပိုတိုတယ်။

**ထည့်ထားတာ**

- လုပ်ဖူးသမျှ
- Skill
- ဘာသာစကား
- Career aspiration
- နေချင်တဲ့ နေရာ၊ လစာ အပါအဝင် preference

**ဖိုင်ကို ဘယ်လို ဆောက်လဲ**

1. သုံးဖူးတဲ့ Claude နဲ့ ChatGPT ထဲက skill နဲ့ ပတ်သက်တဲ့ စာအားလုံးကို text အဖြစ် ထုတ်ခိုင်းသည်။ ChatGPT ထဲက အလုပ်မှတ်တမ်းက အကြောင်းအရာ အများဆုံး ထွက်ခဲ့တယ်။
2. Portfolio၊ LinkedIn၊ resume ကနေ ဆွဲသည်။ Resume မှာ စာအနည်းဆုံး။
3. Speech-to-text နဲ့ ရေလည်ပြောပြီး မှတ်ထားသည်။
4. Agent ကို profile ထဲ ကွက်လပ်ရှာခိုင်းပြီး ကိုယ့်ကို interview လုပ်ခိုင်းသည်။ နားကြပ်တပ်၊ လမ်းလျှောက်၊ ဖြေသည်။
5. အသစ်သင်ရင် skill file ထဲ အလိုအလျောက် ထည့်တဲ့ rule ထားသည်။ Terminal၊ MCP၊ AI နဲ့ လုပ်တဲ့ အသစ်တွေလည်း ဝင်သည်။

**Agent မလုပ်စေတာ**

- ကိုယ့်အစား လျှောက်လွှာ မတင်စေဘူး
- ကိုယ့်အစား စာမရေးစေဘူး
- ဆုံးဖြတ်ချက်ကို လူက ချန်ထားတယ်
- JD ကို လူဖတ်ပြီးမှ လျှောက်တယ်

### နေ့စဉ် အလုပ်စီးဆင်းမှု

**ရှာပြီး ခွဲသည်**

Prompt ရည်ရွယ်ချက်က ဒီလို။ ရာထူးတွေကို profile နဲ့ တိုက်ပြီး အုပ်စု ၃ ခုခွဲခိုင်းသည်။

- `to apply`
- `check first`
- `not a fit`

ပုံမှန် ၂–၃ မိနစ် ကြာတယ်။ Demo မှာ US နဲ့ Canada၊ product designer နဲ့ design system engineer ဆိုပြီး ကျယ်ကျယ် ဖွင့်ထားလို့ ရလဒ်များတယ်။ Apply link က တကယ့် listing ကို ဖွင့်သည်။

**တစ်ခုချင်း အမှတ်ပေးသည်**

Clio (Canada) ကို profile နဲ့ `rank my compatibility out of 10` လို့ မေးတယ်။ ၈/၁၀ ထွက်ပြီး JD တောင်းတာနဲ့ profile ရှိတာ ဇယားလိုက်ပြတယ်။ ၁၀ မပြည့်တဲ့ အကြောင်းရင်းကို သင်ယူစရာ resource အဖြစ် ပြန်ပေးတယ်။ သင်ပြီးကြောင်း ပြောရင် skill profile ထဲ ပြန်ဝင်တယ်။

**Dashboard**

အရင်က Notion မှာ ကိုယ်တိုင် ရိုက်ထည့်တယ်။ အခု Notion ဒေတာကို ထုတ်ပြီး Claude နဲ့ dashboard လုပ်ထားတယ်။ `I have applied to Clio` လို့ ပြောရုံနဲ့ dashboard ကိုယ်တိုင် ထည့်သည်။ သူ့တကယ့် dashboard က entry၊ စာသား၊ gap အားလုံးကို သိမ်းထားလို့ interview မတိုင်ခင် ကွာဟချက် ပြန်ကျက်လို့ရတယ်။

**Inbox**

Gmail ကို Claude နဲ့ ချိတ်သည်။ `check my inbox` တစ်ခွန်းတည်းနဲ့ အီးမေးလ်ဖတ်၊ dashboard status ပြင်သည်။ Demo မှာ အီးမေးလ် ၅ စောင် တွေ့တယ်။ တကယ့် account မှာ အဖြေကို draft လုပ်ခိုင်းနိုင်တယ်။ ပို့တာကိုတော့ Gmail ထဲ ကိုယ်ပြန်ဖတ်မှ ပို့သည်။

**မနက်ခင်း report**

```text
every weekday at 9:00, run my daily job check on this Mac and save the report to today.md
```

Weekend မထည့်ဘူး။ ဖိုင်ထဲမှာ အလုပ်ဘေးမှာ ၁၀ မှ အမှတ်ပါလို့ ဘယ်ဟာကို အရင်လျှောက်မလဲ ရွေးလို့ရတယ်။ Laptop ပိတ်ထားရင် ဒီ cron မလည်ဘူး။

**ATS resume**

Skill file ကနေ ရာထူးတစ်ခုချင်းအတွက် ATS-friendly resume PDF ထုတ်သည်။ Design system engineer, manager, designer, lead စသဖြင့် ရာထူးအလိုက် ပြောင်းလို့ရအောင် generic တစ်ခုတည်း မပို့တော့ဘူး။ PDF တွေကို job အလိုက် folder ထဲ သိမ်းသည်။ Prompt က `create resume ATS-friendly for this`။ ATS စည်းမျဉ်းကို Google မှာ ပထမ link ယူပြီး Claude ကို ပေးခဲ့တာပဲ။

### သူ့ကိန်းဂဏန်း

- အလုပ်မရသေးဘူး
- Callback 20% — အကုန်လုံးကို အစုလိုက် မလျှောက်ဘဲ ကိုက်တာပဲ ရွေးလို့ ဒီနှုန်းရတယ်လို့ ပြောသည်
- တစ်ပတ် အချိန် ၁ နာရီခွဲခန့်
- တစ်ပတ် လျှောက်လွှာ ၁၀–၁၅ ခု
- Medium ဆောင်းပါး link က Miro ပေါ်မှာ

**Sil က ဖြည့်တာ:** Board ပေါ် ရာထူး ၂၀၀ ကျော်ရှိတယ်။ Agent က နေ့တိုင်း ရာထူး ဖွင့်နေသေးလား စစ်သည်။ ကုမ္ပဏီက ကိုယ့်စာမျက်နှာကို မပြင်ရင် အပြင်က မသိနိုင်ဘူး။

**Marco က ဖြည့်တာ:** Laptop ပိတ်ထားလည်း လည်စေချင်ရင် GitHub က **Dossier** ကို ကြည့်ပါ။ Kanban၊ flowchart ပါပြီး Erica လုပ်တာနဲ့ နီးတယ်။ Open source။ Link က Miro ပေါ်မှာ။

**Common mistake:** AI ကို job board ပေါ် အလိုအလျောက် လျှောက်ခိုင်းတာ။ Firewall ရှိနိုင်ပြီး JD ကို လူမဖတ်ရင် ကိုက်ညီမှုလည်း ပျက်တယ်။

**Rule of thumb:** Profile ရှည်လေ agent ရဲ့ ဆုံးဖြတ်ချက် ပိုကောင်းလေ။ ဒါပေမဲ့ နောက်ဆုံးဖတ်တာ၊ လျှောက်တာ၊ အီးမေးလ်ပို့တာက လူ။

---

## ၄။ Aletta — Chip နဲ့ Bella

**Timestamp:** ဒုတိယ presentation၊ ၂၅ မိနစ်ခန့်

**သူက ဘယ်သူလဲ:** Spain ကနေ ဝင်တယ်။ Barcelona meetup တက်ဖူးတယ်။ ကိုယ့်ကို design engineer လို့ ခေါ်တယ်။ Freelance ကို United Nations အလုပ်ကနေ စခဲ့တယ်။ Brad Frost အတွက် လုပ်ဖူးပြီး Mango မှာလည်း လုပ်ဖူးတယ်။

**နာမည်နှစ်ခု**

- **Bella** — သူ့ design system။ ခွေးနာမည်။ အစိတ်အပိုင်း ၁၀၀ ဝန်းကျင်။ ကိုယ့် site ကို code ကနေ ဆောက်ထားပြီး Figma မှာ မဆွဲခဲ့ဘူး။ Component library က Figma မှာ ရှိသေးတယ်။
- **Chip** — Bella ကို ဖတ်တဲ့ dashboard။ လူနဲ့ agent နှစ်မျိုးလုံး ဖတ်နိုင်အောင် လုပ်ထားတယ်။ အစက ဒီနှစ်ဆန်း Claude hackathon ကနေ ပေါ်ခဲ့တယ်။ အကြံနဲ့ ဖွဲ့စည်းပုံက ဖေဖော်ဝါရီ / မတ်လ။ ဒီ demo အတွက် နိုဝင်ဘာ ပထမအပတ်ကုန်ကနေ ညတိုင်း ဆက်ဆောက်ခဲ့တယ်။

သူတစ်ယောက်တည်း သုံးနေတဲ့ tool။ Accessibility ပါအောင် ကြိုးစားထားတယ်။ တခြား design system နဲ့ မစမ်းရသေးဘူး။

### ဘာပြဿနာကို ဖြေတာလဲ

- System အကြောင်း သိချင်တိုင်း Claude ကို မေးရင် token ကုန်တယ်
- ရလဒ်က terminal နဲ့ Markdown ထဲမှာ ရှိနေလို့ လူမဖတ်ဖြစ်ဘူး။ သူက လူတွေ ၇၉% က စာကို ဖတ်မယ့်အစား ကောက်နုတ်ကြည့်တယ်လို့ ပြောသည်
- Figma၊ Markdown၊ Storybook၊ code ဘယ်ဟာက နောက်ဆုံးအမှန်လဲဆိုတာ နေ့တိုင်း လိုက်စစ်နေရတယ်
- Stakeholder က design system ကို မဝယ်ချင်သေးဘူး။ AI ခေတ်မှာ documentation နဲ့ အခြေခံ system မရှိရင် agent ကို မထောက်ပံ့နိုင်ဘူး

### Chip ရဲ့ စည်းမျဉ်း

**သုံးချက်ပဲ ကြည့်တယ် — မြင်၊ စစ်၊ ပြင်။**

- Live ဖိုင်ကို ဖတ်ပြီး ကွာနေတာကို ပြသည်
- Check၊ drift၊ gap ကို ခွဲပြသည်
- Gap တစ်ခုချင်း plan ပေါ်တယ်။ Plan ကို ပြင်လို့ရတယ်
- လူက yes မပြောရင် ဘာမှ မလည်ဘူး
- Context ပိုမပေးဘူး၊ လျှော့ပေးတယ်
- မေးခွန်းတစ်ခုကို chart တစ်ခု

**အရောင်**

| အရောင် | အဓိပ္ပာယ် |
| --- | --- |
| အစိမ်း | အောင် |
| အဝါ | ကြည့်ရန် |
| အနီ | ကျ |
| အပြာ | ပစ်မှတ် |

နာမည်ကို transcript မှာ “Nick Deveretz” လို့ ကြားရသည်။ စာလုံးပေါင်းကို မပြင်ဘဲ ဒီအတိုင်း မှတ်ထားသည်။

**Audit ဥပမာ:** coverage, contracts, contrast, gate။ ကိန်းဂဏန်းတိုင်း နောက်မှာ လုပ်စရာ တစ်ခု ပါရမယ်။

**Health dashboard**

- Code နဲ့ Figma ကြား gap
- ဘာကြောင့် ကွာလဲ၊ ဘယ်လို စစ်ခဲ့လဲ
- Contrast / a11y
- Component check — သူက ၁၀၉/၁၀၉ ပြည့်အောင် လုပ်ချင်တယ်
- Demo ထဲက client switcher တစ်ခု ပြင်ရင် ၆ မိနစ်ခန့်
- Approve လုပ်မှ board ပေါ် task တက်ပြီး အလုပ်လုပ်နေတာကို မြင်ရတယ်
- Code ကို နားမလည်ရင် “help me understand” လို့ ခိုင်းပြီး ဘာကြောင့် ဒီလို ရေးလဲ ရှင်းခိုင်းလို့ရတယ်

**Live docs**

Figma → Zeroheight → code လိုက်တိုက်စရာ မလိုအောင် docs က အလုပ်လုပ်နေရင်း update ဖြစ်တယ်။ Component ကို နှိပ်ကြည့်လို့ရတယ်။ ဘာကြောင့် keyboard accessibility ပါလဲ ရှင်းထားတယ်။ Spec အမှတ် နိမ့်နေရင် code မှာ အရင်လုပ်ပြီး Figma ကို ပြန်မပြင်ရသေးလို့လို့ demo မှာ ပြောသည်။ Prompt နဲ့ plan ပါလို့ approve လုပ်ပြီး ပြင်ခိုင်းလို့ရတယ်။ Component တစ်ခုချင်းမှာ story, doc page, contract, Figma parity ကို စစ်သည်။

**History နဲ့ local model**

AI က အပြောင်းအလဲတိုင်းကို Markdown မှတ်ထားလို့ “ဘယ်သူ docs ပြင်လဲ” လိုက်မေးစရာ နည်းတယ်။ ဖတ်ရှင်းချင်ရင် local model **Qwen** ကို မေးသည်။ Token မကုန်စေချင်လို့။

**Playground**

Claude က ပေးတဲ့ စာရှည်ကို မဖတ်ဘဲ ပုံကြည့်ချင်လို့ ဆောက်နေတဲ့ နေရာ။ Markup၊ comment၊ တစ်ခါတည်း ပို့လို့ရအောင် လုပ်ထားတယ်။ အပြီးမသတ်သေးဘူး။ Demo ထဲမှာ markup mode ကနေ ပြန်မထွက်နိုင်တဲ့ bug တက်ခဲ့တယ်။

**ထပ်ပြောနေရတဲ့ အရာကို rule ပြောင်းခြင်း**

တစ်ခုတည်းကို အကြိမ်ကြိမ် ပြောနေရရင် agent က အဲဒီတောင်းဆိုမှုကို ရေတွက်ပြီး rule တစ်ခု ရေးပေးသည်။ အဲဒီ rule ကို gate ထဲ ထည့်လိုက်ရင် နောက်တစ်ခါ မဖန်တီးခင် စစ်ပြီးမှ အောင်မယ်။

**Bella pipeline ကို မြင်အောင်**

Source ဘယ်ကလာလဲ၊ check ဘာလဲ၊ gate ကျန်းမာရင် merge လုပ်မယ်။ Gate ပျက်ရင် pipeline ပြတ်တယ်။ Agent workflow, audit, skill တွေကို ဒီမြေပုံပေါ်မှာ ကြည့်ချင်တယ်။ Figma connector နဲ့ Notion (သူသင်ထားတာတွေ သိမ်းတဲ့ database) က WIP။

**Agent အသင်း**

Agent တွေကို နာမည်ပေးပြီး အဖွဲ့လို ပြောခိုင်းထားတယ်။ အသေးစိတ် မပြောသေးဘူး။

### နောက်ထပ် လုပ်မယ့်အရာ

- Terminal ကို Chip ထဲ ထည့်ပြီး Claude desktop ကနေ ထွက်ချင်တယ်
- Model တစ်ခုတည်းအပေါ် မမှီချင်ဘူး။ လွယ်တာ local၊ ခက်တာကို task အလိုက် model ရွေးမယ်
- MD ဖိုင် တင်ပြီး တခြား system ကို ချက်ချင်း စစ်ချင်တယ်
- `Present` နှိပ်ရင် stakeholder deck ထွက်လာစေချင်တယ်။ ကုမ္ပဏီ brand အတိုင်း ဖြစ်ရမယ်။ ဒီ session အတွက် မအောင်သေးဘူး
- ဖုန်းကနေ ထိန်းချင်တာ နောက်တစ်ဆင့်

**ယူလို့ရတဲ့ နေရာ:** GitHub ကနေ Bella+Code ဆွဲလို့ရအောင် Miro မှာ တင်ထားသည်။ သူ့အကြံက repo ကို Claude ထဲ ထည့်ပြီး `set this up for me` လို့ ခိုင်းကြည့်ဖို့။ သူကိုယ်တိုင် တခြား system နဲ့ မစမ်းရသေးလို့ ရလဒ်ကို သူ့ဆီ ပြန်ပြောစေချင်တယ်။ ဆက်သွယ်ဖို့ LinkedIn နဲ့ ကိုယ့် site လည်း Miro မှာ ရှိသည်။

**သူလည်း အလုပ်ရှာနေပြီး Erica ရဲ့ tool ကို သုံးနေတယ်။**

**Common mistake:** Audit တွေ အကုန်ထပ်ဆောက်နေတာ။ သူကိုယ်တိုင် နောက်ဆုံးမှာ less is more ကို ပြန်ရောက်မယ်လို့ ပြောသည်။

**Rule of thumb:** ဒေတာကို ပုံလုပ်ပြီး ရပ်မထားနဲ့။ ကိန်းတစ်ခုချင်းမှာ ပြင်မယ့် plan ပါမှ dashboard က အသုံးဝင်တယ်။

---

## ၅။ Mike နဲ့ Marco — component spec

**Timestamp:** နောက်ဆုံး presentation (“components ကို လနဲ့ မဆွဲဘဲ စက္ကန့်ပိုင်းအတွင်း”)

**သူတို့ ဘယ်သူလဲ:** Mike က infrastructure, architecture, spec ဘက်။ DTCG editor။ Design tokens ကို ကြာရှည် လုပ်ခဲ့သူ။ Marco က ရှေ့တန်းက system တွေ ဆောက်သူ။ Token Studio ကို Figma variables မရှိခင် plugin အဖြစ် စခဲ့တယ်။ ကမ္ဘာတစ်ဝှမ်း လူ ၄၀၀,၀၀၀ နီးပါး သုံးဖူးတယ်။ Esther Chiron တို့နဲ့ headless design system၊ theming၊ component token ကို စမ်းခဲ့ပြီး အလုပ်မဖြစ်တာတွေကို ပြန်ဖြုတ်ခဲ့တယ်။

ဒီအပိုင်းက AI jam ထဲမှာ AI မဟုတ်တဲ့ အပိုင်းကို Mike က ပိုစိတ်ဝင်စားတယ်လို့ ပြောသည်။ နောက် ၂ ပတ်မှာ livestream နက်နက် ပြမယ်။ Link ကို chat / Miro မှာ ထားမယ်။

### ဘာကြောင့် spec လိုသေးလဲ

Design Tokens version 1 ရှိပြီ။ Spec က ဘယ်တော့မှ မပြီးဘူး။ HTML/CSS လိုပဲ အချိန်ကြာမှ ကောင်းလာတာ။ Component ကို ထုတ်ဖို့ နှစ်ပေါင်းများစွာ မအောင်ခဲ့ဘူး။ လွန်ခဲ့တဲ့ ၉ လကမှ ပထမဆုံး အဆင်ပြေတဲ့ အရိပ်အယောင် ပေါ်ခဲ့တယ်။

အရင်က ၆၀–၈၀% အထိပဲ ရောက်တယ်။ အခု ပုံစံက

1. Deterministic generation က ၆၀–၈၀% ကို ယူသည်
2. AI က ကျန်တာကို ဖြည့်သည်
3. Spec က AI ရဲ့ ရလဒ်ကို ပြန်စစ်သည်

PJ လည်း ဒီလို ဒေတာအဖြစ် သတ်မှတ်ဖို့ လုပ်နေတယ်လို့ chat မှာ ပြောကြသည်။

### Engine နှစ်ခု

- Token engine
- Component engine

ဘယ်သူမှ spec ကို လက်နဲ့ မရေးဘူး။ Token ကိုလည်း လက်နဲ့ မရေးတော့ဘူး။ Claude + MCP နဲ့ ရေးသည်။ သူတို့ system မှာ ဆုံးဖြတ်ချက် မှတ်ထားတဲ့ token ၅၀၀ ရှိပြီး ထွက်လာတဲ့ token က ၂၀၀၀–၃၀၀၀ လောက်ရှိတယ်။ Contrast, alpha, scale function တွေ ပါသည်။

**Demo ထဲက project**

- နေ့လည်က Lightning Design System Figma ကို import လုပ်ခိုင်းတယ်။ Token တွေက တခြား library မှာ ရှိနေလို့ အချိန်တစ်ဝက်လောက် token architecture မှာ ကုန်သွားတယ်
- Acme playground မှာ brand နှစ်ခု — **Ember** နဲ့ **Harbor**။ Dark mode လည်း ပြသည်။ Component ကို ကြိုတင် ပုံမဖုတ်ထားဘဲ ကြည့်ချိန်မှာ live တွက်သည်
- Brand နှစ်ခုကို ဘေးချင်းယှဉ်ပြလို့ရတယ်
- Radius ကို full လို့ တစ်ချက်ပြောင်းရင် spec တစ်ခုလုံး လိုက်ပြောင်းတယ်။ Figma မှာ variant တိုင်း လိုက်မပြင်ရတော့ဘူး

**Rule ဥပမာ**

- Focus ဖြစ်ရင် border ပြောင်း၊ နောက်ထပ် တန်ဖိုးတစ်ခု ထည့်
- Quiet ဖြစ်ရင် နောက်ခံကို ပွင့်အောင် လုပ်
- Intent အားလုံးကို sticker sheet ပေါ် live ပြသည်
- ဘယ် prop ကို ကြည့်နေလဲ spec ဘက်မှာ အစက်နဲ့ ပြသည်

### Figma, docs, code ကို ဘယ်ကထုတ်လဲ

အရင်းအမြစ်တစ်ခုတည်းကနေ ထုတ်သည်။

- Figma library တစ်ခုလုံးကို ဗလာဖိုင်ထဲ ရေးသည်။ Demo မှာ ၂ မိနစ်ဝန်းကျင်။ Tool call အများကြီးမှာ Figma bug ရှိလို့ နှေးတာ။ Bug မရှိရင် ၂၀ စက္ကန့်လောက်နဲ့ ပြီးမယ်လို့ ပြောသည်။ Figma မှာ background worker မရှိလို့ UI ပိတ်နေတယ်
- Button, card အပါအဝင် variant အပြည့်
- Card ကို Arabic လို့ ပြောင်းရင် RTL ဖြစ်သွားတယ်
- Radius ပြောင်းထားတာကို ပုံနှစ်ခု diff လုပ်ပြီး ဘယ် button ပြောင်းသွားလဲ မြင်အောင် ပြသည်
- Philip ရဲ့ cyberpunk ဖိုင် (Yoguri လို့ ခေါ်ကြည့်တာ) တစ်ဖိုင်ပေးပြီး button intent, disabled, light/dark ထုတ်ပြသည်။ Philip က ဒီ session မတက်ဖြစ်ဘူး

**Code / docs ထွက်ပေါက်**

- Component CSS နဲ့ selector
- Token export
- HTML အတွက် Markdown
- React, Vue, Angular
- Engine က component တစ်ခုကို မီလီစက္ကန့်ပိုင်းနဲ့ ထုတ်သည်
- Docs မှာ props, slots, events ပြသည်။ Button နှိပ်ရင် event log ထွက်သည်
- Platform တိုင်း ၁၀၀% မတူနိုင်ဘူး။ Figma မှာ focus ring ထည့်ရတာ အဆင်မပြေလို့ မထည့်ကြဖို့ ပြောသည်။ iOS / Android လည်း ကွာမယ်

Compiler အသစ်တစ်ခု ရေးရင် နာရီပိုင်းနဲ့ ရေးလို့ရအောင် spec ထဲမှာ အချက်အလက် အပြည့်ထည့်ထားတယ်။

### Accessibility နဲ့ validation

Button ကို အစကနေ ပြန်မသတ်မှတ်ဘူး။ ARIA pattern ပေါ်မှာ တိုးချဲ့တယ်။ ပုံစံနဲ့ အပြုအမူကို သတ်မှတ်ပြီး ရှိပြီးသား pattern ကို ဆက်သုံးသည်။

Docs အောက်ခြေမှာ guidance ရှိသည်။ ဥပမာ — view တစ်ခုမှာ primary button တစ်ခုထက် မသုံးရ။

**ဘာကြောင့် AI နဲ့ တွဲရလဲ**

Agent က မရှိတဲ့ variable ကို တီထွင်တတ်တယ်။ Spec ဆိုတဲ့ စစ်လို့ရတဲ့ boilerplate ပေးရင် ရလဒ် ပိုကောင်းတယ်။ Agent က validation loop ကို ကြိုက်တယ်။ Token ဘက်မှာ အလုပ်အများဆုံးက မမှန်တဲ့ token / theme ရေးလို့မရအောင် engine နဲ့ schema ထားတာပဲ။ အဲဒါကို component ဆီ ယူလာတာ။

Engine က Figma ဖိုင် ဒါမှမဟုတ် code component ကို spec နဲ့ ယှဉ်ပြီး ကွာတာကို agent ဆီ ပြန်ပေးလို့ရတယ်။ Version နဲ့ provenance လည်း မှတ်လို့ရမယ့် အဆင့်ကို သွားချင်တယ်။

**Meta Asterisk**

Import လုပ်တုန်းက code-first၊ logic အခြေခံမို့ တစ်ခါတည်း အောင်တယ်။ Custom workaround များတဲ့ system အဟောင်းတွေက အစမှာ မအောင်သေးဘူး။ Asterisk ကို ပြန်မဆောက်ရသေးပေမယ့် မြင်ရသမျှက သေသပ်တယ်လို့ Mike က ပြောသည်။

### ဘယ်တော့ သုံးလို့ရမလဲ

- Format က ပိုင်ဆိုင်မှုအဖြစ် ပိတ်ထားတာ မဟုတ်ဘူး။ Open format အဖြစ် ထုတ်မယ်
- အခုတော့ feedback အရင်ယူချင်တယ်
- Tokyo platform (Figma plugin မဟုတ်) မှာ အခမဲ့ account လုပ်လို့ရမယ်
- Playground ကို နောက်တစ်ပတ်ဝန်းကျင် ဖွင့်မယ်လို့ ပြောသည်။ Standalone လည်း ထားမယ်
- Link က Miro မှာ ရှိပြီးသား
- နက်နက် livestream က ၂ ပတ်အကြာ

**Rule of thumb:** Core system က feature team ကို မပိတ်ရ။ သူတို့ pattern ကို spec အဖြစ် ပြန်လက်ခံပြီး system ထဲ ပြန်သွင်းလို့ရရမယ်။

---

## ၆။ Design-system အလုပ် နောက်တစ်ဆင့်

**Timestamp:** အပိတ်မေးခွန်း

**Idea:** ပြောင်းသွားတာက အကြံကို လက်တွေ့ဖြစ်အောင် ပြောင်းတဲ့ အမြန်နှုန်း။ Design system ရဲ့ အလုပ်က Figma library နှိပ်တာ၊ variant ၁၄၀၀ ဆွဲတာ မဟုတ်ဘူး။ အတွေ့အကြုံကောင်းဖို့ building block နဲ့ စည်းမျဉ်းကို ရှာတာ။

**Brand နဲ့ system ကြား**

- Brand က JPEG, Photoshop ပို့တတ်တယ်
- System team က အဲဒီပုံတစ်ခုကို အခြေအနေ ၂၀၀ မှာ ဘယ်လို အလုပ်လုပ်လဲ logic ရှာရတယ်
- Brand က marketing site မှာ system မသုံးချင်ဘူးလို့ ပြောရင် system က brand ကို မပြောနိုင်သေးလို့
- Design ↔ engineering ကွာဟချက်လိုပဲ brand ↔ system ↔ product ကွာဟချက်ကို ပိတ်ဖို့ အချိန်ပိုရလာမယ်

**Marco ရဲ့ စကား:** Button police လုပ်ဖို့ မဟုတ်ဘူး။ Brand က “ဒီနောက်ခံပေါ် ဒီ button ကို ဒီလိုမြင်ချင်တယ်” ဆိုတာရဲ့ logic ကို ရှာပြီး application အားလုံးမှာ အတိုင်းအတာတက်အောင် လုပ်ရမယ်။

---

## ၇။ အပိတ်မှာ Sil ပြောထားတာ

- Miro မှာ လူတွေ၊ resource တွေ ချိတ်ရန်။ Europe၊ အထူးသဖြင့် Berlin က လူများတယ်
- နောက် AI Jam က ဇန်နဝါရီ။ ဖေဖော်ဝါရီမှာ နောက်တစ်ခု။ Conference က မတ်လ
- Terminal ကို စမ်းရန်။ မတတ်သေးရင် screenshot နဲ့ ChatGPT ကို တပ်ဆင်ခိုင်းလို့ရတယ်။ Sil ကိုယ်တိုင် အဲဒီလို စခဲ့တယ်
- နောက် jam မှာ ကိုယ်ဆောက်ထားတာ လာပြရန်

---

## သဘောတရားများ

| Term | Plain explanation | ဒီ jam ထဲက ဥပမာ |
| --- | --- | --- |
| MCP | Agent က ပြင်ပစနစ်ကို မေးလို့ရအောင် ချိတ်တဲ့ server | Into Design Systems job MCP။ `Install this` နဲ့ တပ်ပြီး session အသစ်ဖွင့်ရသည် |
| Skill profile | အလုပ်ရှာတဲ့အခါ agent အတွက် ကိုယ့်အကြောင်း မှတ်တမ်း | Erica ရဲ့ Markdown။ လုပ်ဖူးသမျှ၊ ဘာသာစကား၊ လစာ၊ နေရာ၊ ရည်မှန်းချက် |
| Check first / not a fit | JD ကို ဖတ်ပြီးမှ ဆုံးဖြတ်မယ့် အုပ်စုနဲ့ မလျှောက်တော့တဲ့ အုပ်စု | Profile နဲ့ တိုက်ပြီး နေ့စဉ် report မှာ ခွဲသည် |
| Compatibility score | ရာထူးတစ်ခုနဲ့ ကိုယ့် profile ဘယ်လောက်ကိုက်လဲ | Clio ၈/၁၀။ ၁၀ မပြည့်ရင် သင်စရာ link ပါသည် |
| ATS-friendly resume | လျှောက်လွှာစနစ်က ဖတ်လွယ်အောင် စီထားတဲ့ CV | Skill file ကနေ ရာထူးအလိုက် PDF ထုတ်သည် |
| Dossier | Laptop ပိတ်ထားလည်း အလုပ်ရှာ routine လည်နိုင်တဲ့ open-source project | Kanban နဲ့ flowchart ပါသည်။ Link က Miro |
| Bella | Aletta ရဲ့ ကိုယ်ပိုင် design system | အပိုင်း ၁၀၀ ခန့်။ Site က code-first |
| Chip | Bella ရဲ့ ကျန်းမာရေးကို မြင်၊ စစ်၊ ပြင်တဲ့ app | Gap တစ်ခုကို plan အဖြစ် ဖွင့်ပြီး approve မှ ပြင်သည် |
| Drift / gap | မှတ်ထားတာနဲ့ လက်ရှိ ဖိုင် ကွာနေတာ | Code နဲ့ Figma မတူတာ။ Figma parity မရှိသေးရင် docs မှာ အမှတ်နိမ့်သည် |
| Gate | အောင်မှ နောက်အဆင့်တက်ခွင့်ပေးတဲ့ စစ်ဆေးချက် | Rule တစ်ခုကို gate ထဲထည့်ရင် မအောင်ခင် မပြီးဘူး |
| Source of truth | ထွက်ပေါက်အားလုံးရဲ့ မူရင်း | Mike/Marco မှာ spec။ Aletta မှာ live files + Chip |
| Design token | အရောင်၊ အကွာ၊ စာလုံးလို ဆုံးဖြတ်ချက်ကို ဒေတာလုပ်ထားတာ | ဆုံးဖြတ်ချက် ၅၀၀ ကနေ token ၂၀၀၀–၃၀၀၀ ထွက်သည် |
| Component spec | Component ရဲ့ prop, rule, slot, event ကို ပလက်ဖောင်းမရွေး မှတ်တဲ့ format | တစ်ခါရေးပြီး Figma, CSS, React, Vue, Angular, docs ထုတ်သည် |
| Rule | Variant တိုင်းကို လက်နဲ့ မရေးဘဲ အခြေအနေပေါ်မူတည်ပြီး ပြောင်းတဲ့ စည်း | Focus မှာ border ပြောင်း။ Quiet မှာ နောက်ခံပွင့် |
| ARIA pattern | Accessibility အတွက် ရှိပြီးသား အပြုအမူပုံစံ | Button ကို အစကနေ မဆောက်ဘဲ pattern ပေါ် တိုးချဲ့သည် |
| Validation loop | ရလဒ်ကို schema နဲ့ ပြန်စစ်ပြီး မှားတာ ပြင်တဲ့ သံသရာ | Agent က ဒီ loop ရှိမှ spec အတိုင်း ပိုနီးစပ်တယ် |
| Asterisk | Meta ရဲ့ design system | Code-first မို့ spec ထဲ တစ်ခါတည်း ဝင်တယ် |
| Local LLM | ကိုယ့်စက်ပေါ်မှာ မေးလို့ရတဲ့ model | Aletta က Qwen ကို သိပြီးသားဒေတာ မေးဖို့ သုံးသည်။ Token မကုန်စေချင်လို့ |

---

## Q&A

**Q:** Erica၊ အလုပ်ရပြီလား။ Tool က lead ထွက်အောင် ကူလား။  
**A:** မရသေးဘူး။ Callback 20%။ တစ်ပတ် ၁၀–၁၅ နေရာ၊ အချိန် ၁ နာရီခွဲခန့်။ အကုန်မလျှောက်ဘဲ ကိုက်တာပဲ ရွေးလို့ အရင်အကြိမ်တွေထက် ကောင်းလာတယ်။  
**Useful only if:** ကိုယ်လည်း selective ရှာမယ်ဆိုမှ ဒီကိန်းကို နှိုင်းယှဉ်ပါ။ အစုလိုက် လျှောက်တဲ့ နည်းလမ်းနဲ့ မတူဘူး။

**Q:** Portfolio / resume ကို ရာထူးအလိုက် ပြင်လား၊ တစ်ခုတည်း ပို့လား။  
**A:** Skill file ကနေ ရာထူးအလိုက် ATS PDF ထုတ်သည်။ Engineer, manager, designer, lead အလိုက် ပြောင်းလို့ရတယ်။ PDF ကို job folder ထဲ သိမ်းသည်။  
**Useful only if:** Profile ထဲမှာ ရာထူးအမျိုးမျိုးအတွက် အထောက်အထား အမှန် ရှိပြီးသားဆိုမှ။

**Q:** ATS-friendly ဆိုတာ ဘာလဲ။  
**A:** Erica က Google ရဲ့ ပထမ link ကို Claude ကို ပေးပြီး အဲဒီအတိုင်း ထုတ်ခိုင်းတယ်။ Jam ထဲမှာ စည်းမျဉ်းအသေးစိတ် မဖွင့်ပြဘူး။  
**Useful only if:** ကိုယ်တိုင် လက်ရှိ ATS လမ်းညွှန်တစ်ခုကို source အဖြစ် သိမ်းပြီးမှ ထုတ်မယ်ဆိုရင်။

**Q:** Board ပေါ်က ရာထူးတွေ နောက်ဆုံးအခြေအနေလား။  
**A:** ၂၀၀ ကျော်ရှိပြီး agent က နေ့တိုင်း ဖွင့်နေသေးလား စစ်သည်။ ကုမ္ပဏီက မပြင်ထားရင် မသိနိုင်ဘူး။  
**Useful only if:** လျှောက်ခါနီး listing ကို လူက ထပ်ဖွင့်စစ်မယ်ဆိုရင်။

**Q:** Laptop ပိတ်ရင် morning report လည်သေးလား။  
**A:** Erica ရဲ့ Mac cron က စက်ပိတ်ရင် မလည်ဘူး။ Server ပေါ် လည်စေချင်ရင် Dossier လို project ကို ကြည့်ပါ။  
**Useful only if:** အမြဲဖွင့်ထားတဲ့ စက် ဒါမှမဟုတ် server ရှိရင်။

**Q:** Chip ကို ထုတ်ရောင်းမလား။ ဘယ်လောက်ကြာဆောက်လဲ။  
**A:** GitHub ကနေ ယူလို့ရအောင် တင်ထားပြီ။ တခြား system နဲ့ မစမ်းရသေးဘူး။ အကြံက ဖေဖော်ဝါရီ/မတ်။ ဒီ demo အဆင့်ကို နိုဝင်ဘာ ပထမအပတ်ကုန်ကနေ ညစဉ် ဆောက်ခဲ့တယ်။ Stakeholder အတွက် `Present` ခလုတ်က မပြီးသေးဘူး။  
**Useful only if:** ကိုယ့် system နဲ့ စမ်းမယ်၊ ရလဒ်ကို သူ့ဆီ ပြန်ပြောမယ်ဆိုရင်။

**Q:** Component ကို agent က စက္ကန့်ပိုင်းနဲ့ ဆောက်ပေးရင် design-system လူတွေ ဘာလုပ်မလဲ။  
**A:** Tooling နှိပ်တဲ့ အချိန် လျော့မယ်။ စည်းမျဉ်း၊ brand logic၊ feature team က ပြန်ပို့တဲ့ custom pattern ကို system ထဲ သွင်းတဲ့ အလုပ်က ကျန်မယ်။  
**Useful only if:** ကိုယ့်အချိန်ကို variant ဆွဲတာကနေ rule ရေးတာဘက် ပြောင်းမယ်ဆိုရင်။

**Q:** Spec ကို ဘယ်က ရမလဲ။  
**A:** Open format လုပ်မယ်။ အခု feedback အရင်ယူချိန်။ Tokyo platform မှာ အခမဲ့ account၊ playground ကို နောက်တစ်ပတ်ဝန်းကျင်။ Link က Miro။  
**Useful only if:** စောစော စမ်းပြီး ကောင်းတာ/မကောင်းတာ ပြန်ပြောမယ်ဆိုရင်။

---

## ဒီအပတ် လုပ်မယ့်အရာ

- [ ] `jobs.intodesignsystems.com/mcp` ကို ဖတ်ပြီး Claude Code မှာ `Install this` နဲ့ တပ်ကြည့်ရန်။ တပ်ပြီး session အသစ် ဖွင့်ရန်။
- [ ] ကိုယ့် skill profile Markdown စတင်ရန်။ အရင်ဆုံး လုပ်ဖူးတာ၊ ဘာသာစကား၊ နေချင်တဲ့ နေရာ၊ မလုပ်ချင်တာ ၄ ခုပဲ။ Agent ကို ကွက်လပ် interview လုပ်ခိုင်းရန်။
- [ ] Job တစ်ခုကို `to apply` / `check first` / `not a fit` နဲ့ ခွဲခိုင်းပြီး ၁၀ မှ အမှတ် တောင်းကြည့်ရန်။ လျှောက်တာကို ကိုယ်တိုင်ပဲ လုပ်ရန်။

**Try on a real task**

- Portfolio ဒီ site အတွက် Chip လို “မြင်၊ စစ်၊ ပြင်” သုံးချက်ပဲ ထားပြီး စမ်းရန်။ ပထမ audit က Figma မသုံးဘဲ code နဲ့ ရေးထားတာတွေရဲ့ ကျန်းမာရေး။ ကိန်းတစ်ခုချင်းမှာ ပြင်မယ့် လုပ်စရာ တစ်ခု ထည့်ရန်။
- Component တစ်ခုကို variant မဆွဲခင် rule နှစ်ခုပဲ ရေးကြည့်ရန်။ ဥပမာ focus နဲ့ quiet။

**Adopt**

- Agent အတွက် မှတ်ဉာဏ်ကို chat မှာ မထားဘဲ Markdown profile / spec ထဲ ထားရန်
- လွယ်တဲ့မေးခွန်းကို local model၊ ခက်တဲ့ပြင်ဆင်မှုကို approve လုပ်မှ လည်တဲ့ loop
- အလုပ်လျှောက်စာကို ရာထူးအလိုက် skill file ကနေ ထုတ်ပြီး ကိုယ်ဖတ်မှ ပို့ရန်

**Skip for now**

- Chip ကို တခြား system နဲ့ production အဖြစ် မယူသေးပါ။ စမ်းကြည့်ဖို့ပဲ
- Component spec playground က နောက်တစ်ပတ်မှ။ Format မထွက်သေးခင် ကိုယ့် spec ကို မပြန်ရေးပါနဲ့
- Dossier ကို server မရှိသေးရင် မတပ်ပါနဲ့

---

## ပြန်ကျက်မယ့် မေးခွန်း

**Q:** Erica ရဲ့ agent က အလုပ်လျှောက်စာ ဘယ်အဆင့်အထိ လုပ်ပေးလဲ။  
**A:** ရှာ၊ ခွဲ၊ အမှတ်ပေး၊ dashboard နဲ့ inbox update၊ resume PDF နဲ့ အီးမေးလ် draft။ လျှောက်တာနဲ့ ပို့တာကို လူက လုပ်သည်။

**Q:** Skill profile ထဲ ဘာတွေ ပါလဲ။  
**A:** လုပ်ဖူးသမျှ၊ skill၊ ဘာသာစကား၊ career aspiration၊ နေရာနဲ့ လစာလို preference။ တကယ့်ဖိုင်က အကြောင်း ၁၀၀၀ ကြောင်း။

**Q:** Morning report ကို ဘယ်လို ခိုင်းလဲ။  
**A:** Weekday မနက် ၉ နာရီ၊ ဒီ Mac ပေါ်မှာ job check လည်ပြီး `today.md` ထဲ သိမ်းခိုင်းသည်။ အလုပ်ဘေးမှာ ၁၀ မှ အမှတ် ပါသည်။

**Q:** Chip မှာ အရောင်လေးရောင်က ဘာအဓိပ္ပာယ်လဲ။  
**A:** အစိမ်း အောင်၊ အဝါ ကြည့်ရန်၊ အနီ ကျ၊ အပြာ ပစ်မှတ်။

**Q:** Chip မှာ လူက ဘယ်အဆင့်မှာ ပါရမလဲ။  
**A:** Plan ကို yes ပြောမှ ပြင်သည်။ ဘာမှ အလိုအလျောက် မပြီးသွားဘူး။

**Q:** Token ၅၀၀ နဲ့ ထွက်လာတဲ့ token ၂၀၀၀–၃၀၀၀ ဘာကွာလဲ။  
**A:** ၅၀၀ က မှတ်ထားတဲ့ ဆုံးဖြတ်ချက်။ ကျန်တာက function တွေက ထုတ်ပေးတဲ့ output။

**Q:** Radius တစ်ခုပြောင်းရင် Figma variant အကုန် ဘာလို့ လိုက်မပြင်ရတော့တာလဲ။  
**A:** ပြင်တာက spec ထဲက တန်ဖိုးတစ်ခု။ Engine က variant အားလုံးကို အဲဒီ spec ကနေ ပြန်ထုတ်သည်။

**Q:** AI ကို spec ဘာလို့ ပေးရတာလဲ။  
**A:** မရှိတဲ့ variable မတီထွင်အောင် schema နဲ့ ပြန်စစ်လို့ရဖို့။ Deterministic အပိုင်းက ၆၀–၈၀%၊ AI က ကျန်တာ၊ spec က စစ်တာ။

**Q:** Asterisk import ဘာလို့ တစ်ခါတည်း အောင်သလဲ။  
**A:** Code-first ဖြစ်ပြီး logic နဲ့ ဆောက်ထားလို့။ Workaround များတဲ့ system အဟောင်းက အစမှာ မအောင်ဘူး။

**Q:** ဒီ jam အရ design-system လူရဲ့ နောက်အလုပ်က ဘာလဲ။  
**A:** Brand ပုံတစ်ပုံကို အခြေအနေများစွာမှာ အလုပ်လုပ်မယ့် စည်းမျဉ်းအဖြစ် ပြောင်းပြီး feature team ရဲ့ custom pattern ကို system ထဲ ပြန်သွင်းတာ။

---

## လင့်များ

| ဘာလဲ | ဘယ်မှာ |
| --- | --- |
| Jam Miro board | `bit.ly/jamnovember` — chat ပျောက်ပြီးနောက် ဒီမှာ ကျန်သည် |
| Job MCP | `jobs.intodesignsystems.com/mcp` |
| Erica ရဲ့ Medium ဆောင်းပါး | Miro |
| Dossier repo | Miro။ Transcript မှာ URL မပါ |
| Chip / Bella+Code GitHub၊ Aletta ရဲ့ site နဲ့ LinkedIn | Miro |
| Token / component playground | Miro။ Tokyo platform၊ နောက်တစ်ပတ်ဝန်းကျင် |
| Mike နဲ့ Marco ရဲ့ livestream | ၂ ပတ်အကြာ။ Link က chat / Miro |
| Conference | မတ်လ။ Site နာမည်ကို Into Design Systems လို့ မှတ်ပြီး URL ကို Miro မှာ စစ်ရန် |

---

## Appendix

မူရင်း transcript က ဒီ note ရဲ့ အရင်းအမြစ်ပဲ။ Study note ထဲ ပြန်မထည့်တော့ပါ။ ပြန်စစ်ချင်ရင် မူရင်းထဲက Erica ရဲ့ install demo၊ Aletta ရဲ့ Chip walkthrough၊ Marco ရဲ့ Ember/Harbor demo ကိုပဲ ပြန်ဖွင့်ပါ။

မသေချာတာတွေကို ဒီအတိုင်း ထားထားသည်။

- Conference URL တစ်ခါ “into-design-assistance.com” လို့ ကြားရသည်
- Chart အရောင်ကို ပြောတဲ့လူနာမည် “Nick Deveretz”
- Local model နာမည်က Qwen (“Quen” လို့ ကြားရသည်)
- Philip ရဲ့ ဖိုင်နာမည် “Yoguri”
- Platform နာမည် “Tokyo”
- အစပိုင်း တစ်နေရာမှာ သီချင်းနဲ့ နာမည်တွေ ရောနေတဲ့ စကားသံ ရှိသည်။ အဲဒါကို သင်ခန်းစာထဲ မထည့်ပါ
