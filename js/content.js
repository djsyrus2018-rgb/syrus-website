/**
 * SYRUS AKA 1996 — Bilingual Content & Ecosystem Data (EN / MY)
 * ---------------------------------------------------------------------------
 * Quick guide to plug in your real links & phone numbers:
 * 1. SoundCloud / Beatport: Update `url` (and optional `embedUrl` iframe src)
 *    inside `musicPlatforms` below.
 * 2. Social Media: Update YouTube, TikTok & Facebook URLs in `socialLinks`.
 * 3. SYRUS TV Playlist: Paste your YouTube Playlist ID (e.g. "PLxxxxxxx...")
 *    into `ventures.syrusTv.youtubePlaylistId` to show the live embedded playlist.
 * 4. LUMINA Tickets: Paste a live ticket checkout URL into
 *    `ventures.lumina.externalTicketUrl` when an event goes on sale (while empty,
 *    the built-in ticket reservation modal opens automatically).
 * 5. Business Phone Numbers: Replace the placeholder numbers inside
 *    `businessContacts` for The Mixing Academy (1 number) and EMC (Yangon & Naypyidaw).
 */

window.SYRUS = window.SYRUS || {};

window.SYRUS.content = {
  artistName: "SYRUS",
  artistAlias: "AKA 1996",
  logoMain: "assets/logos/syrus-logo-3d.png",
  logoWhite: "assets/logos/syrus-logo-white.png",
  bookingEmail: "djsyrus2018@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/djsyrus2018@gmail.com",
  bookingPhone: "+959 984830023",
  bookingPhoneHref: "tel:+959984830023",
  tiktokHandle: "@syrus_1996",
  tiktokUrl: "https://www.tiktok.com/@syrus_1996",
  pressKitUrl: "assets/syrus-press-kit.jpg",
  heroImage: "assets/images/press-01-mask.jpg",
  heroImageSecondary: "assets/images/hero-guitar-live.jpg",
  profileImage: "assets/images/press-02-jacket.jpg",

  i18n: {
    en: {
      metaTitle: "SYRUS — DJ & Future Bass / Melodic Bass Producer | Myanmar",
      navMusic: "Music",
      navPhotos: "Visuals",
      navVentures: "Ventures",
      navShows: "Credits",
      navAbout: "About",
      navPressKit: "Press Kit",
      navBooking: "Contact & Booking",

      heroEyebrow: "DJ · FUTURE BASS / MELODIC BASS PRODUCER · MYANMAR",
      heroAlias: "AKA 1996",
      heroSubtitle:
        "Well-known DJ & Future Bass / Melodic Bass Music Producer from Myanmar — also performing and producing Afro House & Afro Tech under the 1996 alias.",
      heroCtaListen: "Listen Music",
      heroCtaBook: "Book for Shows",
      heroStatus: "OPEN FOR BOOKINGS",
      heroCoords: "OPEN FORMAT · FUTURE BASS · MELODIC BASS · AFRO HOUSE · AFRO TECH",
      heroFrameCaption: "PRESS PORTRAIT · 01",
      scrollCue: "SCROLL",

      musicIndex: "01",
      musicTitle: "Music & Releases",
      musicSub:
        "Explore SYRUS & 1996 on SoundCloud, listen to the official 1996 Original Mix release on Beatport, and follow on social media.",
      socialsHeading: "Social Media",
      visitPlatform: "Open Link",

      photosIndex: "02",
      photosTitle: "Visuals",
      photosSub: "Selected studio press portraits and live stage moments.",
      filterAll: "All",
      lightboxClose: "Close",
      lightboxPrev: "Previous photo",
      lightboxNext: "Next photo",

      venturesIndex: "03",
      venturesTitle: "Ventures & Projects",
      venturesSub:
        "Event organizing in Naypyidaw, travel vlogs, DJ education, and professional DJ equipment sales & services.",
      viewContactBtn: "View Contact",

      showsIndex: "04",
      showsTitle: "Played At",
      showsSub:
        "Notable nightlife venues, clubs, and festival stages performed across Myanmar.",

      aboutIndex: "05",
      aboutTitle: "About",
      aboutLead:
        "SYRUS is a well-known DJ and Future Bass / Melodic Bass Music Producer from Myanmar. Adapting effortlessly across club, bar, and festival stages, he delivers energetic, emotional, and storytelling sets nationwide.",
      aliasHeading: "ABOUT 1996",
      aliasBody:
        "1996 is the dedicated alias of DJ SYRUS focusing on Afro House and Afro Tech — including an official Original Mix release on Beatport and signature Afro House remixes of local tracks. As the Founder and Main Artist of LUMINA (Naypyidaw), he curates Afro House, House Music, and Melodic Techno nights.",
      profileFrameCaption: "SYRUS AKA 1996 · PROFILE",
      pressKitBtn: "View Press Kit Sheet",
      aboutSpecsTitle: "Press Kit / Profile",
      aboutSpecs: [
        { label: "Artist", value: "SYRUS AKA 1996" },
        { label: "Origin", value: "Myanmar" },
        { label: "SYRUS", value: "Future Bass · Melodic Bass · Open-Format DJ" },
        { label: "1996 Alias", value: "Afro House · Afro Tech · Beatport Original Mix" },
        { label: "Organizer", value: "LUMINA (Naypyidaw) · Afro / House / Melodic Techno" },
        { label: "Businesses", value: "The Mixing Academy · EMC DJ Sales & Services · SYRUS TV" }
      ],

      pressKitIndex: "06",
      pressKitTitle: "Press Kit (Logos, Press Photos & Visuals)",
      pressKitSub:
        "Official high-resolution press assets for promoters, designers, media, and stage VJs.",

      bookingIndex: "07",
      bookingTitle: "Contact & Booking",
      bookingSub:
        "Direct bookings for DJ SYRUS / 1996, plus dedicated contacts for The Mixing Academy and EMC DJ Sales & Services.",
      directPhoneLabel: "Phone",
      directEmailLabel: "Direct Booking Email",
      socialsLabel: "Social",
      businessContactsHeading: "Business Contacts",

      formNameLabel: "Name",
      formNamePlaceholder: "Your name or venue",
      formEmailLabel: "Email",
      formEmailPlaceholder: "you@example.com",
      formTypeLabel: "Inquiry Type",
      formTypeClub: "Club / Festival Booking",
      formTypePrivate: "Bar / Private / Exclusive Event",
      formTypeCollab: "Remix / Music Collaboration",
      formTypePress: "Press / Media",
      formDateCityLabel: "Date & City",
      formDateCityPlaceholder: "e.g. March 2027 · Yangon / Naypyidaw",
      formMessageLabel: "Message",
      formMessagePlaceholder: "Venue details, set length, concept, or timeline...",
      formSubmit: "Send Inquiry",
      formSending: "Sending...",
      formErrorRequired: "Please complete your name, a valid email address, and a short message.",
      formNetworkError:
        "Could not send automatically right now. Please try again or email djsyrus2018@gmail.com directly.",
      formSuccessTitle: "Message sent.",
      formSuccessBody:
        "Thank you for reaching out to SYRUS AKA 1996. Your booking inquiry has been delivered directly to djsyrus2018@gmail.com.",
      formActivationTitle: "One-time Gmail activation needed.",
      formActivationBody:
        "FormSubmit sent an 'Activate Form' email to djsyrus2018@gmail.com (check Inbox or Spam). Click Activate once, and every inquiry after that will arrive directly in your Gmail.",
      formMailtoBtn: "Open in Email Client",
      formResetBtn: "Send Another",

      ticketModalEyebrow: "LUMINA · NAYPYIDAW",
      ticketModalTitle: "Ticket Reservation",
      ticketModalDesc:
        "Reserve tickets for upcoming LUMINA Afro House, House Music & Melodic Techno events in Naypyidaw. Online payment links will go live when each date is announced.",
      ticketTierLabel: "Ticket Tier",
      ticketTierEarly: "Early Bird Pass",
      ticketTierGeneral: "General Admission",
      ticketTierVip: "VIP Table / Group",
      ticketQtyLabel: "Quantity",
      ticketNameLabel: "Full Name",
      ticketNamePlaceholder: "Your full name",
      ticketPhoneLabel: "Phone Number",
      ticketPhonePlaceholder: "09 ...",
      ticketSubmit: "Request Ticket",
      ticketErrorRequired: "Please enter your name and phone number.",
      ticketSuccessTitle: "Reservation request ready.",
      ticketSuccessBody:
        "We'll confirm your LUMINA Naypyidaw ticket by phone or email shortly. You can also send your request directly right now:",
      ticketClose: "Close",

      footerCopy: "© 2026 SYRUS AKA 1996. All rights reserved.",
      footerTop: "Back to top"
    },

    my: {
      metaTitle: "SYRUS — မြန်မာနိုင်ငံ၏ DJ နှင့် Future Bass / Melodic Bass Producer",
      navMusic: "တေးဂီတ",
      navPhotos: "ဓာတ်ပုံများ",
      navVentures: "လုပ်ငန်းများ",
      navShows: "ဖျော်ဖြေမှုများ",
      navAbout: "အကြောင်းအရာ",
      navPressKit: "Press Kit",
      navBooking: "ဆက်သွယ်ရန်နှင့် Booking",

      heroEyebrow: "မြန်မာနိုင်ငံ၏ လူသိများသော DJ · FUTURE BASS / MELODIC BASS PRODUCER",
      heroAlias: "AKA 1996",
      heroSubtitle:
        "မြန်မာနိုင်ငံ၏ လူသိများသော DJ နှင့် Future Bass / Melodic Bass Music Producer — Afro House / Afro Tech ဂီတများကို 1996 alias အမည်ဖြင့် တီးခတ်ဖျော်ဖြေ ထုတ်လုပ်နေသူ။",
      heroCtaListen: "သီချင်းများ နားထောင်ရန်",
      heroCtaBook: "ပွဲငှားရမ်းရန်",
      heroStatus: "ပွဲစဉ်များ လက်ခံနေပါသည်",
      heroCoords: "OPEN FORMAT · FUTURE BASS · MELODIC BASS · AFRO HOUSE · AFRO TECH",
      heroFrameCaption: "PRESS ပုံတူ · 01",
      scrollCue: "အောက်သို့",

      musicIndex: "01",
      musicTitle: "တေးဂီတနှင့် ထုတ်လုပ်မှုများ",
      musicSub:
        "SYRUS နှင့် 1996 ၏ SoundCloud အကောင့်များ၊ Beatport တွင် ထွက်ရှိထားသော 1996 Original Mix နှင့် Social Media များကို ဝင်ရောက်ကြည့်ရှု နားထောင်နိုင်ပါသည်။",
      socialsHeading: "Social Media",
      visitPlatform: "ဝင်ရောက်ကြည့်ရန်",

      photosIndex: "02",
      photosTitle: "ဓာတ်ပုံမှတ်တမ်း",
      photosSub: "တရားဝင် စတူဒီယို Press ဓာတ်ပုံများနှင့် Live စင်မြင့်မှတ်တမ်းများ။",
      filterAll: "အားလုံး",
      lightboxClose: "ပိတ်ရန်",
      lightboxPrev: "ရှေ့ပုံ",
      lightboxNext: "နောက်ပုံ",

      venturesIndex: "03",
      venturesTitle: "လုပ်ငန်းနှင့် ပရောဂျက်များ",
      venturesSub:
        "နေပြည်တော် LUMINA ပွဲစီစဉ်မှု၊ SYRUS TV ခရီးသွား Vlog၊ The Mixing Academy DJ သင်တန်းနှင့် EMC DJ စက်ပစ္စည်း အရောင်း/ဝန်ဆောင်မှု။",
      viewContactBtn: "ဆက်သွယ်ရန် ကြည့်ရန်",

      showsIndex: "04",
      showsTitle: "ဖျော်ဖြေခဲ့သော နေရာများ",
      showsSub:
        "မြန်မာနိုင်ငံတစ်ဝန်းရှိ ထိပ်တန်း Nightlife Club များ၊ Venue များနှင့် Festival စင်မြင့်များ။",

      aboutIndex: "05",
      aboutTitle: "အကြောင်းအရာ",
      aboutLead:
        "SYRUS သည် မြန်မာနိုင်ငံ၏ လူသိများသော DJ နှင့် Future Bass / Melodic Bass တေးဂီတထုတ်လုပ်သူတစ်ဦး ဖြစ်သည်။ Club၊ Bar နှင့် Festival စင်မြင့်တိုင်းတွင် ပရိသတ်ကို စွဲမက်စေမည့် ဖျော်ဖြေမှုများကို ကျွမ်းကျင်စွာ တီးခတ်ဖန်တီးနိုင်သူ ဖြစ်သည်။",
      aliasHeading: "1996 ALIAS အကြောင်း",
      aliasBody:
        "1996 သည် Afro House နှင့် Afro Tech ဂီတများကို အဓိကထား တီးခတ်/ထုတ်လုပ်သည့် DJ SYRUS ၏ သီးသန့် Alias ဖြစ်ပြီး Beatport တွင် Original Mix ထွက်ရှိထားသကဲ့သို့ ပြည်တွင်းသီချင်း Afro House Remix များကြောင့်လည်း လူသိများသည်။ ထို့အပြင် နေပြည်တော်တွင် Afro House၊ House Music နှင့် Melodic Techno ပွဲများ စီစဉ်သည့် LUMINA ၏ Organizer & Main Artist ဖြစ်သည်။",
      profileFrameCaption: "SYRUS AKA 1996 · PROFILE",
      pressKitBtn: "Press Kit ကြည့်ရန်",
      aboutSpecsTitle: "Press Kit / အချက်အလက်များ",
      aboutSpecs: [
        { label: "အနုပညာရှင်", value: "SYRUS AKA 1996" },
        { label: "အခြေစိုက်ရာ", value: "မြန်မာ" },
        { label: "SYRUS", value: "Future Bass · Melodic Bass · Open-Format DJ" },
        { label: "1996 Alias", value: "Afro House · Afro Tech · Beatport Original Mix" },
        { label: "Organizer", value: "LUMINA (နေပြည်တော်) · Afro / House / Melodic Techno" },
        { label: "လုပ်ငန်းများ", value: "The Mixing Academy · EMC DJ Sales & Services · SYRUS TV" }
      ],

      pressKitIndex: "06",
      pressKitTitle: "Press Kit (Logo၊ Press ဓာတ်ပုံနှင့် Visual များ)",
      pressKitSub:
        "ပွဲစီစဉ်သူများ၊ ဒီဇိုင်နာများ၊ မီဒီယာနှင့် စင်မြင့် VJ များအတွက် တရားဝင် High-Res ဖိုင်များ။",

      bookingIndex: "07",
      bookingTitle: "ဆက်သွယ်ရန်နှင့် ပွဲငှားရမ်းခြင်း",
      bookingSub:
        "DJ SYRUS / 1996 ပွဲငှားရမ်းရန်နှင့် The Mixing Academy / EMC DJ Sales & Services တို့အတွက် သီးသန့်ဆက်သွယ်ရန် ဖုန်းနံပါတ်များ။",
      directPhoneLabel: "ဖုန်းနံပါတ်",
      directEmailLabel: "တိုက်ရိုက် Booking အီးမေးလ်",
      socialsLabel: "Social",
      businessContactsHeading: "လုပ်ငန်းဆက်သွယ်ရန်",

      formNameLabel: "အမည်",
      formNamePlaceholder: "သင်၏အမည် သို့မဟုတ် Venue",
      formEmailLabel: "အီးမေးလ်",
      formEmailPlaceholder: "you@example.com",
      formTypeLabel: "ဆက်သွယ်သည့် အကြောင်းအရာ",
      formTypeClub: "Club / Festival ဖျော်ဖြေမှု",
      formTypePrivate: "Bar / သီးသန့်ပွဲ / Exclusive Event",
      formTypeCollab: "Remix / တေးဂီတ ပူးပေါင်းဖန်တီးမှု",
      formTypePress: "Press / မီဒီယာ",
      formDateCityLabel: "ရက်စွဲနှင့် မြို့",
      formDateCityPlaceholder: "ဥပမာ — မတ် ၂၀၂၇ · ရန်ကုန် / နေပြည်တော်",
      formMessageLabel: "မက်ဆေ့ချ်",
      formMessagePlaceholder: "ပွဲနေရာ၊ Set ကြာချိန်၊ အစီအစဉ် သို့မဟုတ် အသေးစိတ်အချက်အလက်...",
      formSubmit: "ပေးပို့ရန်",
      formSending: "ပေးပို့နေပါသည်...",
      formErrorRequired: "အမည်၊ မှန်ကန်သော အီးမေးလ်လိပ်စာနှင့် မက်ဆေ့ချ်တို့ကို ပြည့်စုံစွာ ဖြည့်သွင်းပေးပါ။",
      formNetworkError:
        "လောလောဆယ် အလိုအလျောက် မပို့နိုင်သေးပါ။ ထပ်စမ်းကြည့်ပါ သို့မဟုတ် Email App ဖြင့် တိုက်ရိုက်ပို့နိုင်ပါသည်။",
      formSuccessTitle: "မက်ဆေ့ချ် ပေးပို့ပြီးပါပြီ။",
      formSuccessBody:
        "SYRUS AKA 1996 ထံ ဆက်သွယ်ပေးသည့်အတွက် ကျေးဇူးတင်ပါသည်။ သင်၏ Booking မက်ဆေ့ချ်ကို djsyrus2018@gmail.com ဆီ တိုက်ရိုက်ပေးပို့ပြီးပါပြီ။",
      formActivationTitle: "Gmail မှာ တစ်ကြိမ် Activate လုပ်ပေးပါ။",
      formActivationBody:
        "ပထမဆုံးအကြိမ်ဖြစ်လို့ FormSubmit က djsyrus2018@gmail.com ဆီ (Inbox သို့ Spam) 'Activate Form' မေးလ်ပို့ထားပါတယ်။ အဲဒီလင့်ခ်ကို တစ်ခါနှိပ်ပြီးတာနဲ့ နောက်ပိုင်း inquiry အားလုံး Gmail ထဲ တိုက်ရိုက်ဝင်ပါလိမ့်မယ်။",
      formMailtoBtn: "Email App ဖြင့် ပေးပို့ရန်",
      formResetBtn: "နောက်တစ်စောင် ပို့ရန်",

      ticketModalEyebrow: "LUMINA · နေပြည်တော်",
      ticketModalTitle: "Ticket ကြိုတင်မှာယူရန်",
      ticketModalDesc:
        "နေပြည်တော်တွင် ကျင်းပမည့် LUMINA Afro House၊ House Music နှင့် Melodic Techno ပွဲများအတွက် Ticket ကြိုတင်မှာယူနိုင်ပါသည်။ ပွဲရက်ကြေညာသည့်အခါ အွန်လိုင်းငွေချေစနစ်ကိုပါ ချိတ်ဆက်ပေးပါမည်။",
      ticketTierLabel: "Ticket အမျိုးအစား",
      ticketTierEarly: "Early Bird Pass",
      ticketTierGeneral: "General Admission",
      ticketTierVip: "VIP Table / Group",
      ticketQtyLabel: "အရေအတွက်",
      ticketNameLabel: "အမည်အပြည့်အစုံ",
      ticketNamePlaceholder: "သင်၏အမည်",
      ticketPhoneLabel: "ဖုန်းနံပါတ်",
      ticketPhonePlaceholder: "09 ...",
      ticketSubmit: "Ticket မှာယူရန်",
      ticketErrorRequired: "အမည်နှင့် ဖုန်းနံပါတ်ကို ဖြည့်သွင်းပေးပါ။",
      ticketSuccessTitle: "မှာယူမှု အဆင်သင့်ဖြစ်ပါပြီ။",
      ticketSuccessBody:
        "LUMINA နေပြည်တော်ပွဲ Ticket အတွက် မကြာမီ ပြန်လည်ဆက်သွယ်ပေးပါမည်။ အောက်ပါခလုတ်ဖြင့် Email / ဖုန်း တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်။",
      ticketClose: "ပိတ်ရန်",

      footerCopy: "© 2026 SYRUS AKA 1996. မူပိုင်ခွင့်အားလုံး ထိန်းသိမ်းထားသည်။",
      footerTop: "အပေါ်သို့ ပြန်သွားရန်"
    }
  },

  /**
   * Music Platforms — SoundCloud (SYRUS), SoundCloud (1996), Beatport (1996 Original Mix)
   * Paste your real profile/release URLs into `url`, and optional iframe widget src into `embedUrl`.
   */
  musicPlatforms: [
    {
      id: "sc-syrus",
      platform: "SoundCloud",
      artist: "SYRUS",
      accent: "orange",
      badge: { en: "Future Bass / Melodic Bass", my: "Future Bass / Melodic Bass" },
      title: { en: "SYRUS on SoundCloud", my: "SYRUS SoundCloud" },
      desc: {
        en: "Stream the latest tracks, Future Bass / Melodic Bass productions, and club sets from SYRUS.",
        my: "SYRUS ၏ နောက်ဆုံးတင်ထားသော သီချင်းများ၊ Future Bass / Melodic Bass ဖန်တီးမှုများနှင့် Set များကို တိုက်ရိုက်နားထောင်ပါ။"
      },
      cta: { en: "Open SoundCloud", my: "SoundCloud ဖွင့်ရန်" },
      url: "https://soundcloud.com/user-658508477-242332523/tracks",
      embedUrl:
        "https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Fusers%2F1057715725&color=%230369a1&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false"
    },
    {
      id: "sc-1996",
      platform: "SoundCloud",
      artist: "1996",
      accent: "sky",
      badge: { en: "Afro House / Afro Tech", my: "Afro House / Afro Tech" },
      title: { en: "1996 on SoundCloud", my: "1996 SoundCloud" },
      desc: {
        en: "Stream the latest Afro House, Afro Tech tracks, and signature local remixes from 1996.",
        my: "1996 alias ၏ နောက်ဆုံးတင်ထားသော Afro House၊ Afro Tech သီချင်းများနှင့် ပြည်တွင်း Remix များကို တိုက်ရိုက်နားထောင်ပါ။"
      },
      cta: { en: "Open SoundCloud", my: "SoundCloud ဖွင့်ရန်" },
      url: "https://soundcloud.com/1996-nineteen-ninety-six/tracks",
      embedUrl:
        "https://w.soundcloud.com/player/?url=https%3A%2F%2Fapi.soundcloud.com%2Fusers%2F1287543595&color=%230369a1&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false"
    },
    {
      id: "bp-1996",
      platform: "Beatport",
      artist: "1996",
      accent: "teal",
      badge: { en: "ORIGINAL MIX · OUT NOW", my: "ORIGINAL MIX · ထွက်ရှိပြီး" },
      title: { en: "1996 — LUMINA (Original Mix)", my: "1996 — LUMINA (Original Mix)" },
      desc: {
        en: "Official Beatport release — preview LUMINA (Original Mix) under the 1996 alias right here.",
        my: "Beatport တွင် ထွက်ရှိထားသော 1996 — LUMINA (Original Mix) ကို ဤနေရာတွင် preview တိုက်ရိုက်နားထောင်နိုင်ပါသည်။"
      },
      cta: { en: "Listen on Beatport", my: "Beatport တွင် နားထောင်ရန်" },
      url: "https://www.beatport.com/release/lumina/7459060",
      embedUrl: "https://embed.beatport.com/?id=7459060&type=release"
    }
  ],

  /**
   * Featured YouTube Song (large embedded player above TikTok & Facebook links)
   */
  featuredYoutube: {
    videoId: "IFqmmGBsCE0",
    embedUrl: "https://www.youtube.com/embed/IFqmmGBsCE0?rel=0",
    url: "https://www.youtube.com/watch?v=IFqmmGBsCE0",
    tag: { en: "YOUTUBE · FEATURED TRACK", my: "YOUTUBE · ရွေးချယ်ထားသော သီချင်း" },
    title: "A YOON x SYRUS — 4 Leaf (Original Mix)",
    cta: { en: "Watch on YouTube", my: "YouTube တွင် ကြည့်ရန်" }
  },

  /**
   * Social Media direct-link cards shown below the featured YouTube player
   */
  socialLinks: [
    {
      id: "youtube",
      platform: "YouTube",
      handle: "@thesyrus5510",
      note: {
        en: "Watch music releases, live sets & videos on The Syrus",
        my: "သီချင်းများ၊ Live Set များနှင့် ဗီဒီယိုများ ကြည့်ရန်"
      },
      url: "https://www.youtube.com/@thesyrus5510"
    },
    {
      id: "tiktok",
      platform: "TikTok",
      handle: "@syrus_1996",
      note: {
        en: "Watch latest videos & live clips on TikTok",
        my: "နောက်ဆုံးတင်ထားသော ဗီဒီယိုများ ကြည့်ရန်"
      },
      url: "https://www.tiktok.com/@syrus_1996"
    },
    {
      id: "facebook",
      platform: "Facebook Page",
      handle: "DJ SYRUS",
      note: {
        en: "Follow latest updates, videos & event announcements",
        my: "နောက်ဆုံးပို့စ်နှင့် ဗီဒီယိုများ ကြည့်ရန်"
      },
      url: "https://www.facebook.com/p/DJ-SYRUS-100083118745445/"
    }
  ],

  /**
   * Visuals Gallery — Pure visual grid (zero captions below images)
   * Paginated 2 photos per page: Page 1 (0,1), Page 2 (2,3), Page 3 (4,5), Page 4 (6,7), plus All.
   */
  photosPerPage: 2,
  photos: [
    {
      id: "photo-01",
      src: "assets/images/live-01-syrus-stage.jpg",
      layout: "wide",
      alt: "SYRUS live stage with LED screens"
    },
    {
      id: "photo-02",
      src: "assets/images/press-05-full-mask.jpg",
      layout: "tall",
      alt: "SYRUS masked portrait in checkered jacket"
    },
    {
      id: "photo-03",
      src: "assets/images/live-02-mask-decks.jpg",
      layout: "landscape",
      alt: "SYRUS masked DJ set on Pioneer decks"
    },
    {
      id: "photo-04",
      src: "assets/images/live-03-co2-club.jpg",
      layout: "landscape",
      alt: "SYRUS club performance with CO2 stage smoke"
    },
    {
      id: "photo-05",
      src: "assets/images/press-06-pink-hoodie.jpg",
      layout: "tall",
      alt: "SYRUS studio portrait in pink hoodie"
    },
    {
      id: "photo-06",
      src: "assets/images/live-04-palm-mask.jpg",
      layout: "wide",
      alt: "SYRUS outdoor twilight masked DJ set"
    },
    {
      id: "photo-07",
      src: "assets/images/live-05-club-crowd.jpg",
      layout: "landscape",
      alt: "SYRUS performing live in club"
    },
    {
      id: "photo-08",
      src: "assets/images/live-06-carnival-wide.jpg",
      layout: "landscape",
      alt: "The Carnival festival stage and crowd"
    }
  ],

  /**
   * Ventures & Projects — LUMINA, SYRUS TV, The Mixing Academy, EMC DJ Sales & Services
   */
  ventures: {
    lumina: {
      name: "LUMINA",
      logo: "assets/logos/lumina.png",
      tag: { en: "NAYPYIDAW · EVENT ORGANIZER", my: "နေပြည်တော် · ပွဲစီစဉ်သူ" },
      genres: "Afro House · House Music · Melodic Techno",
      desc: {
        en: "An electronic music event series based in Naypyidaw, organized by SYRUS. Curating Afro House, House Music, and Melodic Techno nights with immersive production. Online tickets will be available directly here for upcoming editions.",
        my: "နေပြည်တော်တွင် ကျင်းပသည့် Electronic ဂီတပွဲစဉ်များကို SYRUS မှ Organizer အဖြစ် ဦးဆောင်စီစဉ်ပေးနေပါသည်။ Afro House၊ House Music နှင့် Melodic Techno ပွဲများဖြစ်ပြီး နောက်ပိုင်းပွဲများအတွက် Ticket များကိုလည်း ဤ website မှ တိုက်ရိုက်ဝယ်ယူနိုင်အောင် စီစဉ်ထားပါသည်။"
      },
      ticketBtn: { en: "Call +959666133531", my: "Call +959666133531" },
      ticketNote: {
        en: "Opens when next event is announced",
        my: "နောက်လာမည့်ပွဲ ကြေညာချိန်တွင် ဖွင့်လှစ်ပေးပါမည်"
      },
      ticketPhone: "+959666133531",
      ticketPhoneHref: "tel:+959666133531",
      ticketEnabled: false, // Change to `true` when an event launches to enable tap-to-call
      externalTicketUrl: "" // Optional live ticket checkout URL
    },
    syrusTv: {
      name: "SYRUS TV",
      logo: "assets/logos/syrus-tv.jpg",
      tag: { en: "TRAVEL VLOG · YOUTUBE PLAYLIST", my: "ခရီးသွား VLOG · YOUTUBE PLAYLIST" },
      desc: {
        en: "Travel vlogs, tour stories, and behind-the-scenes moments collected into the SYRUS TV YouTube playlist.",
        my: "ခရီးသွား Vlog များ၊ ပွဲခရီးစဉ် အမှတ်တရများနှင့် Behind-the-Scenes ဗီဒီယိုများကို YouTube Playlist ဖြင့် စုစည်းတင်ဆက်ထားပါသည်။"
      },
      cta: { en: "Open Playlist", my: "Playlist ဖွင့်ရန်" },
      playlistUrl: "https://youtube.com/playlist?list=PLXzQfytOKRzK8hQTXU8I7T6r0tiiYj3VY&si=coTxXsWsbW1v2vq9",
      youtubePlaylistId: "PLXzQfytOKRzK8hQTXU8I7T6r0tiiYj3VY"
    },
    subVentures: [
      {
        id: "academy",
        name: "The Mixing Academy",
        logo: "assets/logos/the-mixing-academy.png",
        tag: { en: "DJ TRAINING ACADEMY", my: "DJ သင်တန်းကျောင်း" },
        desc: {
          en: "Structured DJ training courses teaching mixing fundamentals, track selection, and live stage confidence.",
          my: "DJ Mixing အခြေခံမှစ၍ Live စင်မြင့်ဖျော်ဖြေမှုအထိ လက်တွေ့သင်ကြားပေးသည့် DJ သင်တန်းကျောင်း။"
        },
        linkUrl: "#business-contacts"
      },
      {
        id: "emc",
        name: "EMC DJ Sales & Services",
        logo: "assets/logos/emc-dj.png",
        tag: { en: "YANGON · NAYPYIDAW", my: "ရန်ကုန် · နေပြည်တော်" },
        desc: {
          en: "DJ controllers, mixers, accessories, sales, and technical maintenance across Yangon and Naypyidaw branches.",
          my: "DJ စက်ပစ္စည်းများ ရောင်းချခြင်းနှင့် ပြုပြင်ဝန်ဆောင်မှုများ (ရန်ကုန်ဆိုင်နှင့် နေပြည်တော်ဆိုင်)။"
        },
        linkUrl: "#business-contacts"
      }
    ]
  },

  /**
   * Business Contacts — Logo + Phone number(s) right below each logo
   * Replace the placeholder phone numbers with your exact shop/academy numbers.
   */
  businessContacts: [
    {
      id: "contact-academy",
      name: "The Mixing Academy",
      logo: "assets/logos/the-mixing-academy.png",
      phones: [
        {
          label: { en: "Phone", my: "ဖုန်းနံပါတ်" },
          number: "+959 666 133 531",
          href: "tel:+959666133531"
        }
      ]
    },
    {
      id: "contact-emc",
      name: "EMC DJ Sales & Services",
      logo: "assets/logos/emc-dj.png",
      phones: [
        {
          label: { en: "Yangon Branch", my: "ရန်ကုန်ဆိုင်" },
          number: "+959 951 159 737",
          href: "tel:+959951159737"
        },
        {
          label: { en: "Naypyidaw Branch", my: "နေပြည်တော်ဆိုင်" },
          number: "+959 961 931 558",
          href: "tel:+959961931558"
        }
      ]
    }
  ],

  /**
   * Credits — Venues, Clubs & Festivals Played (from official Press Kit)
   */
  credits: {
    venuesHeading: {
      en: "Venues & Clubs Played",
      my: "ဖျော်ဖြေခဲ့သော Club နှင့် Venue များ"
    },
    venues: [
      "Santosa Bar",
      "Club Deluxe",
      "Pioneer (YGN)",
      "Sono Club",
      "Domino",
      "TitanX",
      "Top Level"
    ],
    venuesNote: {
      en: "Plus headline and guest sets at top-tier nightlife venues nationwide.",
      my: "မြန်မာနိုင်ငံတစ်ဝန်းရှိ ထိပ်တန်း Nightlife နေရာများတွင် Headline နှင့် Guest Set များ ဖျော်ဖြေခဲ့သည်။"
    },
    festivalsHeading: {
      en: "Festivals & Events Played",
      my: "ဖျော်ဖြေခဲ့သော Festival နှင့် Event များ"
    },
    festivals: [
      "The Carnival",
      "Lost in the AfroDise",
      "Countdown in the Jungle",
      "Invasion",
      "Atlantis",
      "LUMINA Vol 1 & 2"
    ],
    festivalsNote: {
      en: "And multiple notable festival stages across Myanmar.",
      my: "မြန်မာနိုင်ငံတစ်ဝန်းရှိ ထင်ရှားသော Festival စင်မြင့်များစွာတွင် ပါဝင်ဖျော်ဖြေခဲ့သည်။"
    }
  },

  /**
   * Press Kit Download Folders — Google Drive links for SYRUS, 1996 & VJ Visuals
   */
  pressKitDownloads: [
    {
      id: "pk-syrus",
      title: "SYRUS",
      accent: "sky",
      badge: { en: "Photo & Logo", my: "ဓာတ်ပုံနှင့် Logo" },
      desc: {
        en: "High-resolution SYRUS press portraits and official logo pack for event flyers, posters, and press features.",
        my: "ပွဲပိုစတာများ၊ Flyer များနှင့် မီဒီယာများအတွက် SYRUS ၏ High-Res Press ဓာတ်ပုံနှင့် Official Logo ဖိုင်များ။"
      },
      cta: { en: "Download", my: "Download" },
      url: "https://drive.google.com/drive/folders/1HywpqA4smE0rlj3howCzoKnxTuJgDIbb?usp=sharing"
    },
    {
      id: "pk-1996",
      title: "1996",
      accent: "orange",
      badge: { en: "Photo & Logo", my: "ဓာတ်ပုံနှင့် Logo" },
      desc: {
        en: "Official 1996 alias press portraits and logos for Afro House / Afro Tech bookings and releases.",
        my: "Afro House / Afro Tech ပွဲများနှင့် Release များအတွက် 1996 alias ၏ Press ဓာတ်ပုံနှင့် Logo ဖိုင်များ။"
      },
      cta: { en: "Download", my: "Download" },
      url: "https://drive.google.com/drive/folders/1_P3OtYFuYLV-hZlypEx20FifK6PhgF9-?usp=sharing"
    },
    {
      id: "pk-vj",
      title: "VJ",
      accent: "teal",
      badge: { en: "Stage Visuals", my: "စင်မြင့် Visuals" },
      desc: {
        en: "LED screen visuals, animated logos, and stage visual loops ready for festival and club VJs.",
        my: "Festival နှင့် Club စင်မြင့် VJ များအတွက် LED Visual များနှင့် Animated Logo Visual ဖိုင်များ။"
      },
      cta: { en: "Download", my: "Download" },
      url: "https://drive.google.com/drive/folders/1e9Zpuc9X9rowEsk31ubD2ONv4k2SJRsm?usp=sharing"
    }
  ],

  socials: [
    { label: "TikTok · @syrus_1996", url: "https://www.tiktok.com/@syrus_1996" },
    { label: "YouTube · The Syrus", url: "https://www.youtube.com/@thesyrus5510" },
    { label: "Facebook Page · DJ SYRUS", url: "https://www.facebook.com/p/DJ-SYRUS-100083118745445/" }
  ]
};
