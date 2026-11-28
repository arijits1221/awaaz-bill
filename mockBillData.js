/**
 * MOCK BILL DATA — Awaaz Bill (Hackathon Demo)
 * ------------------------------------------------
 * Simulated data for Home & Shop connections, meter readings,
 * outage status, usual usage baselines, subsidy info, and demo PIN.
 */
window.MOCK_CONNECTIONS = {
  home: {
    id: "home",
    labelHi: "Ghar (Home)",
    consumerName: "Kartik Singh",
    connectionNumber: "4417-223-890",
    area: "Chinhat, Lucknow",
    demoPin: "4567",
    previousMeterReading: 4334,
    thisMonth: {
      units: 186,
      energyCharge: 1090,
      fixedCharge: 150,
      amountDue: 1240,
      currency: "INR",
    },
    lastMonth: {
      units: 142,
      amountDue: 890,
      currency: "INR",
    },
    usualUnitsAvg: 140,
    dueInDays: 5,
    explanationNote:
      "the extra units from the tailoring machine and fan explain most of the increase",
    explanationNoteHi:
      "Silai machine aur pankhe ke zyada chalne se is mahine units badhe hain.",
    usageAlert: {
      active: true,
      percentRise: 31,
      titleHi: "Khapat badh rahi hai (+31%)",
      messageHi:
        "Is mahine aapki bijli ki khapat pichle mahine se 31% zyada hai. Silai machine band karte waqt plug nikaal dein.",
      speechHi:
        "Savdhani! Is mahine aapki bijli ki khapat pichle mahine se 31 pratishat zyada hai. Kaam khatam hone par machine ka switch band rakhein.",
    },
    outage: {
      statusHi: "Feeder marammat chal rahi hai (Outage)",
      restoreTimeHi: "Aaj shaam 4:30 baje tak",
      helpline: "1912",
    },
    history: [
      { month: "October", units: 142, amount: 890, paidDate: "3 Nov 2026" },
      { month: "September", units: 135, amount: 840, paidDate: "4 Oct 2026" },
      { month: "August", units: 148, amount: 930, paidDate: "2 Sep 2026" },
      { month: "July", units: 162, amount: 1040, paidDate: "3 Aug 2026" },
      { month: "June", units: 170, amount: 1110, paidDate: "4 Jul 2026" },
      { month: "May", units: 128, amount: 790, paidDate: "3 Jun 2026" },
    ],
  },

  shop: {
    id: "shop",
    labelHi: "Dukaan (Shop)",
    consumerName: "Kartik Tailor & Repair",
    connectionNumber: "4417-908-112",
    area: "Chinhat Bazaar, Lucknow",
    demoPin: "4567",
    previousMeterReading: 8120,
    thisMonth: {
      units: 310,
      energyCharge: 2130,
      fixedCharge: 250,
      amountDue: 2380,
      currency: "INR",
    },
    lastMonth: {
      units: 214,
      amountDue: 1620,
      currency: "INR",
    },
    usualUnitsAvg: 215,
    dueInDays: 5,
    explanationNote:
      "extra daytime shop hours and heavy iron/motor usage increased the shop meter units",
    explanationNoteHi:
      "Dukaan mein press aur motor zyada der chalne se units badhe hain.",
    usageAlert: {
      active: true,
      percentRise: 45,
      titleHi: "Dukaan ki khapat tez (+45%)",
      messageHi:
        "Dukaan ke meter par khapat 45% badh gayi hai. Agar aise hi chala to agla bill aur zyada aayega.",
      speechHi:
        "Savdhani! Dukaan ke meter par bijli ki khapat 45 pratishat badh gayi hai. Press aur motor ka istemal zaroorat ke samay hi karein.",
    },
    outage: {
      statusHi: "Transformer check ho raha hai (Outage)",
      restoreTimeHi: "Aaj shaam 5:00 baje tak",
      helpline: "1912",
    },
    history: [
      { month: "October", units: 214, amount: 1620, paidDate: "5 Nov 2026" },
      { month: "September", units: 205, amount: 1550, paidDate: "4 Oct 2026" },
      { month: "August", units: 220, amount: 1680, paidDate: "3 Sep 2026" },
      { month: "July", units: 235, amount: 1810, paidDate: "4 Aug 2026" },
      { month: "June", units: 245, amount: 1890, paidDate: "3 Jul 2026" },
      { month: "May", units: 192, amount: 1450, paidDate: "5 Jun 2026" },
    ],
  },
};
