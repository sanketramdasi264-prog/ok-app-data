const fs = require('fs');
const path = require('path');

const PANCHANG_FILE = path.join(__dirname, '../data/panchang.json');
const API_KEY = "841fcb1c925b06c53058eed60882c15e797be1a30486a080a40c6a09a2f2e65d";

// --- Dinvishesh Data (Merged with Sankashti, Ekadashi, Pradosh, Shivaratri, Chaturmas 2026) ---
const dinvisheshData = {
  "01-01-2026": "प्रदोष व्रत",
  "06-01-2026": "अंगारकी संकष्टी चतुर्थी",
  "14-01-2026": "मकर संक्रांत, षट्तिला एकादशी",
  "16-01-2026": "मासिक शिवरात्री",
  "22-01-2026": "माघी गणेश जयंती",
  "23-01-2026": "वसंत पंचमी",
  "29-01-2026": "जया एकादशी",
  "30-01-2026": "प्रदोष व्रत",
  "05-02-2026": "संकष्टी चतुर्थी",
  "13-02-2026": "विजया एकादशी",
  "14-02-2026": "शनि प्रदोष व्रत",
  "15-02-2026": "मासिक शिवरात्री, महाशिवरात्री",
  "27-02-2026": "आमलकी एकादशी",
  "28-02-2026": "शनि प्रदोष व्रत",
  "02-03-2026": "होळी, होलिका दहन",
  "03-03-2026": "धुळवड, चंद्रग्रहण (मुंबईत चंद्रोदयानंतर अंशतः दृश्य)",
  "06-03-2026": "संकष्टी चतुर्थी",
  "08-03-2026": "रंगपंचमी",
  "15-03-2026": "पापमोचनी एकादशी",
  "16-03-2026": "सोम प्रदोष व्रत",
  "17-03-2026": "मासिक शिवरात्री",
  "19-03-2026": "गुढीपाडवा, चैत्र नवरात्रारंभ",
  "21-03-2026": "चैत्रगौर, गौरी तृतीया",
  "26-03-2026": "रामनवमी",
  "29-03-2026": "कामदा एकादशी",
  "30-03-2026": "सोम प्रदोष व्रत",
  "02-04-2026": "हनुमान जयंती",
  "05-04-2026": "संकष्टी चतुर्थी",
  "13-04-2026": "वरुथिनी एकादशी",
  "15-04-2026": "मासिक शिवरात्री, प्रदोष व्रत",
  "19-04-2026": "अक्षय्य तृतीया, परशुराम जयंती",
  "27-04-2026": "मोहिनी एकादशी",
  "28-04-2026": "भौम प्रदोष व्रत",
  "30-04-2026": "नृसिंह जयंती",
  "05-05-2026": "अंगारकी संकष्टी चतुर्थी",
  "13-05-2026": "अपरा एकादशी",
  "14-05-2026": "प्रदोष व्रत",
  "15-05-2026": "मासिक शिवरात्री",
  "27-05-2026": "पद्मिनी एकादशी",
  "28-05-2026": "प्रदोष व्रत",
  "03-06-2026": "संकष्टी चतुर्थी",
  "11-06-2026": "परमा एकादशी",
  "12-06-2026": "प्रदोष व्रत",
  "13-06-2026": "मासिक शिवरात्री",
  "25-06-2026": "निर्जला एकादशी",
  "27-06-2026": "शनि प्रदोष व्रत",
  "29-06-2026": "वटपौर्णिमा",
  "03-07-2026": "संकष्टी चतुर्थी",
  "10-07-2026": "योगिनी एकादशी",
  "11-07-2026": "गौण योगिनी एकादशी (वैष्णव)",
  "12-07-2026": "मासिक शिवरात्री, प्रदोष व्रत",
  "25-07-2026": "आषाढी एकादशी, देवशयनी एकादशी, चातुर्मास प्रारंभ",
  "26-07-2026": "प्रदोष व्रत",
  "29-07-2026": "गुरुपौर्णिमा",
  "02-08-2026": "संकष्टी चतुर्थी",
  "09-08-2026": "कामिका एकादशी",
  "10-08-2026": "सोम प्रदोष व्रत",
  "11-08-2026": "मासिक शिवरात्री",
  "17-08-2026": "नागपंचमी",
  "23-08-2026": "श्रावण पुत्रदा एकादशी",
  "24-08-2026": "गौण पुत्रदा एकादशी (वैष्णव)",
  "25-08-2026": "भौम प्रदोष व्रत",
  "28-08-2026": "रक्षाबंधन, नारळी पौर्णिमा",
  "31-08-2026": "संकष्टी चतुर्थी",
  "04-09-2026": "श्रीकृष्ण जन्माष्टमी",
  "05-09-2026": "गोपाळकाला, दहीहंडी",
  "07-09-2026": "अजा एकादशी",
  "08-09-2026": "भौम प्रदोष व्रत",
  "09-09-2026": "मासिक शिवरात्री",
  "14-09-2026": "गणेश चतुर्थी, हरतालिका तृतीया",
  "15-09-2026": "ऋषिपंचमी",
  "17-09-2026": "ज्येष्ठा गौरी आवाहन",
  "18-09-2026": "ज्येष्ठा गौरी पूजन",
  "19-09-2026": "ज्येष्ठा गौरी विसर्जन",
  "22-09-2026": "पार्श्व एकादशी, परिवर्तिनी एकादशी",
  "24-09-2026": "प्रदोष व्रत",
  "25-09-2026": "अनंत चतुर्दशी, गणेश विसर्जन",
  "29-09-2026": "अंगारकी संकष्टी चतुर्थी",
  "06-10-2026": "इंदिरा एकादशी",
  "08-10-2026": "मासिक शिवरात्री, प्रदोष व्रत",
  "11-10-2026": "नवरात्रारंभ, घटस्थापना",
  "19-10-2026": "दुर्गाष्टमी, महानवमी",
  "20-10-2026": "दसरा, विजयादशमी",
  "22-10-2026": "पापांकुशा एकादशी",
  "23-10-2026": "प्रदोष व्रत",
  "25-10-2026": "कोजागरी पौर्णिमा, शरद पौर्णिमा",
  "29-10-2026": "संकष्टी चतुर्थी",
  "01-11-2026": "भानु सप्तमी",
  "05-11-2026": "वसुबारस, रमा एकादशी",
  "06-11-2026": "धनत्रयोदशी, धन्वंतरी जयंती, प्रदोष व्रत",
  "07-11-2026": "मासिक शिवरात्री",
  "08-11-2026": "नरक चतुर्दशी, लक्ष्मीपूजन, दिवाळी अमावस्या",
  "10-11-2026": "बलिप्रतिपदा, दिवाळी पाडवा",
  "11-11-2026": "भाऊबीज",
  "20-11-2026": "कार्तिकी एकादशी, देवउठनी एकादशी, प्रबोधिनी एकादशी, चातुर्मास समाप्ती",
  "21-11-2026": "तुळशी विवाह प्रारंभ",
  "22-11-2026": "प्रदोष व्रत",
  "24-11-2026": "तुळशी विवाह समाप्ती, त्रिपुरारी पौर्णिमा",
  "27-11-2026": "संकष्टी चतुर्थी",
  "04-12-2026": "उत्पत्ती एकादशी",
  "06-12-2026": "प्रदोष व्रत",
  "07-12-2026": "मासिक शिवरात्री",
  "15-12-2026": "चंपाषष्ठी",
  "20-12-2026": "मोक्षदा एकादशी, वैकुंठ एकादशी, गीता जयंती",
  "21-12-2026": "सोम प्रदोष व्रत",
  "23-12-2026": "दत्त जयंती",
  "26-12-2026": "संकष्टी चतुर्थी"
};

const marathiMapping = {
    tithi: { "Pratipada": "प्रतिपदा", "Dvitiya": "द्वितीया", "Tritiya": "तृतीया", "Chaturthi": "चतुर्थी", "Panchami": "पंचमी", "Shashthi": "षष्ठी", "Shashti": "षष्ठी", "Saptami": "सप्तमी", "Ashtami": "अष्टमी", "Navami": "नवमी", "Dashami": "दशमी", "Ekadashi": "एकादशी", "Dvadashi": "द्वादशी", "Dwadashi": "द्वादशी", "Trayodashi": "त्रयोदशी", "Chaturdashi": "चतुर्दशी", "Purnima": "पौर्णिमा", "Poornima": "पौर्णिमा", "Amavasya": "अमावस्या" },
    paksha: { "Shukla": "शुक्ल", "Krishna": "कृष्ण", "Bright": "शुक्ल", "Dark": "कृष्ण" },
    nakshatra: { "Ashvini": "अश्विनी", "Ashwini": "अश्विनी", "Bharani": "भरणी", "Krittika": "कृत्तिका", "Rohini": "रोहिणी", "Mrigashirsha": "मृगशीर्ष", "Ardra": "आर्द्रा", "Aridra": "आर्द्रा", "Punarvasu": "पुनर्वसू", "Pushya": "पुष्य", "Ashlesha": "आश्लेषा", "Magha": "मघा", "Purva Phalguni": "पूर्वा फाल्गुनी", "Poorva Phalguni": "पूर्वा फाल्गुनी", "Uttara Phalguni": "उत्तरा फाल्गुनी", "Hasta": "हस्त", "Chitra": "चित्रा", "Svati": "स्वाती", "Swati": "स्वाती", "Vishakha": "विशाखा", "Anuradha": "अनुराधा", "Jyeshtha": "ज्येष्ठा", "Jyeshta": "ज्येष्ठा", "Mula": "मूळ", "Moola": "मूळ", "Purva Ashadha": "पूर्वाषाढा", "Poorva Ashadha": "पूर्वाषाढा", "Uttara Ashadha": "उत्तराषाढा", "Uttarasadha": "उत्तराषाढा", "Shravana": "श्रवण", "Dhanishta": "धनिष्ठा", "Shatabhisha": "शततारका", "Satabisha": "शततारका", "Purva Bhadrapada": "पूर्वा भाद्रपदा", "Poorva Bhadrapada": "पूर्वा भाद्रपदा", "Uttara Bhadrapada": "उत्तरा भाद्रपदा", "Revati": "रेवती" },
    yog: {
        "Vishkambha": "विष्कंभ", "Vishkumbha": "विष्कंभ", "Vishkambh": "विष्कंभ",
        "Priti": "प्रीती", "Preeti": "प्रीती",
        "Ayushmana": "आयुष्मान", "Ayushman": "आयुष्मान",
        "Saubhagya": "सौभाग्य", "Soubhagya": "सौभाग्य",
        "Shobhana": "शोभन", "Sobhana": "शोभन", "Shobhan": "शोभन",
        "Atiganda": "अतिगंड", "Atigand": "अतिगंड",
        "Sukarma": "सुकर्मा", "Sukarman": "सुकर्मा",
        "Dhriti": "धृती", "Dhrithi": "धृती",
        "Shula": "शूल", "Soola": "शूल", "Shoola": "शूल", "Sula": "शूल",
        "Ganda": "गंड", "Gand": "गंड",
        "Vriddhi": "वृद्धी", "Vriddha": "वृद्धी", "Vridhi": "वृद्धी",
        "Dhruva": "ध्रुव", "Dhruv": "ध्रुव",
        "Vyaghata": "व्याघात", "Vyagatha": "व्याघात", "Vyaghat": "व्याघात", "Vyaghatha": "व्याघात",
        "Harshana": "हर्षण", "Harshan": "हर्षण",
        "Vajra": "वज्र", "Vajr": "वज्र",
        "Siddhi": "सिद्धी", "Sidhi": "सिद्धी",
        "Vyatipata": "व्यतीपात", "Vyatipat": "व्यतीपात", "Vyathipatha": "व्यतीपात",
        "Variyana": "वरीयान", "Variyan": "वरीयान", "Variyaan": "वरीयान",
        "Parigha": "परिघ", "Parigh": "परिघ",
        "Shiva": "शिव", "Siva": "शिव", "Shiv": "शिव",
        "Siddha": "सिद्ध", "Sidha": "सिद्ध",
        "Sadhya": "साध्य", "Saadhya": "साध्य",
        "Shubha": "शुभ", "Subha": "शुभ", "Shubh": "शुभ",
        "Shukla": "शुक्ल", "Sukla": "शुक्ल",
        "Brahma": "ब्रह्म", "Brahm": "ब्रह्म",
        "Indra": "इंद्र", "Indr": "इंद्र",
        "Vaidhriti": "वैधृती", "Vaidhrithi": "वैधृती", "Vaidhruti": "वैधृती"
    },
    karan: {
        "Bava": "बव", "Bhav": "बव", "Bav": "बव",
        "Balava": "बालव", "Baalav": "बालव", "Balav": "बालव",
        "Kaulava": "कौलव", "Kolav": "कौलव", "Kaulav": "कौलव",
        "Taitila": "तैतिल", "Tetil": "तैतिल", "Taitil": "तैतिल", "Taitula": "तैतिल",
        "Gara": "गरज", "Gar": "गरज", "Garaja": "गरज", "Garaj": "गरज",
        "Vanija": "वणिज", "Vanij": "वणिज", "Vanik": "वणिज",
        "Vishti": "भद्रा", "Visti": "भद्रा", "Bhadra": "भद्रा",
        "Shakuni": "शकुनी", "Sakuni": "शकुनी",
        "Chatushpada": "चतुष्पाद", "Chatushpad": "चतुष्पाद", "Chatuspada": "चतुष्पाद",
        "Naga": "नाग", "Naaga": "नाग", "Nag": "नाग",
        "Kinstughna": "किंस्तुघ्न", "Kimstughna": "किंस्तुघ्न", "Kintudhhana": "किंस्तुघ्न", "Kintughna": "किंस्तुघ्न"
    },
    rashi: { "Aries": "मेष", "Taurus": "वृषभ", "Gemini": "मिथुन", "Cancer": "कर्क", "Leo": "सिंह", "Virgo": "कन्या", "Libra": "तूळ", "Scorpio": "वृश्चिक", "Sagittarius": "धनु", "Capricorn": "मकर", "Aquarius": "कुंभ", "Pisces": "मीन" },
    weekdays: { "Sunday": "रविवार", "Monday": "सोमवार", "Tuesday": "मंगळवार", "Wednesday": "बुधवार", "Thursday": "गुरुवार", "Friday": "शुक्रवार", "Saturday": "शनिवार" },
    lunarMonth: { "Chaitra": "चैत्र", "Vaishakha": "वैशाख", "Vaishakh": "वैशाख", "Jyeshtha": "ज्येष्ठ", "Jyeshta": "ज्येष्ठ", "Ashadha": "आषाढ", "Ashada": "आषाढ", "Shravana": "श्रावण", "Shravan": "श्रावण", "Bhadrapada": "भाद्रपद", "Bhaadrapada": "भाद्रपद", "Ashvina": "आश्विन", "Ashwin": "आश्विन", "Kartika": "कार्तिक", "Kartik": "कार्तिक", "Margashirsha": "मार्गशीर्ष", "Margasirsha": "मार्गशीर्ष", "Pausha": "पौष", "Paush": "पौष", "Magha": "माघ", "Magh": "माघ", "Phalguna": "फाल्गुन", "Phalgun": "फाल्गुन" }
};

const nakshatraArr = ["अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशीर्ष", "आर्द्रा", "पुनर्वसू", "पुष्य", "आश्लेषा", "मघा", "पूर्वा फाल्गुनी", "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाती", "विशाखा", "अनुराधा", "ज्येष्ठा", "मूळ", "पूर्वाषाढा", "उत्तराषाढा", "श्रवण", "धनिष्ठा", "शततारका", "पूर्वा भाद्रपदा", "उत्तरा भाद्रपदा", "रेवती"];
const yogArr = ["विष्कंभ", "प्रीती", "आयुष्मान", "सौभाग्य", "शोभन", "अतिगंड", "सुकर्मा", "धृती", "शूल", "गंड", "वृद्धी", "ध्रुव", "व्याघात", "हर्षण", "वज्र", "सिद्धी", "व्यतीपात", "वरीयान", "परिघ", "शिव", "सिद्ध", "साध्य", "शुभ", "शुक्ल", "ब्रह्म", "इंद्र", "वैधृती"];
const karanArr = ["बव", "बालव", "कौलव", "तैतिल", "गरज", "वणिज", "भद्रा", "शकुनी", "चतुष्पाद", "नाग", "किंस्तुघ्न"];

// --- 60 Samvatsar Cycle (Prabhava to Kshaya) ---
const samvatsarArr = [
    "प्रभव", "विभव", "शुक्ल", "प्रमोद", "प्रजापती", "अंगिरा", "श्रीमुख", "भाव", "युवा", "धाता",
    "ईश्वर", "बहुधान्य", "प्रमाथी", "विक्रम", "वृष", "चित्रभानू", "स्वभानू", "तारण", "पार्थिव", "व्यय",
    "सर्वजित", "सर्वधारी", "विरोधी", "विकृती", "खर", "नंदन", "विजय", "जय", "मन्मथ", "दुर्मुख",
    "हेमलंब", "विलंब", "विकारी", "शार्वरी", "प्लव", "शुभकृत", "शोभकृत", "क्रोधी", "विश्वावसू", "पराभव",
    "प्लवंग", "कीलक", "सौम्य", "साधारण", "विरोधकृत", "परिधावी", "प्रमादी", "आनंद", "राक्षस", "नल",
    "पिंगल", "कालयुक्त", "सिद्धार्थी", "रौद्र", "दुर्मती", "दुंदुभी", "रुधिरोद्गारी", "रक्ताक्षी", "क्रोधन", "क्षय"
];

function toMarathiDigits(num) {
    const digits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    return String(num).replace(/\d/g, d => digits[Number(d)]);
}

// --- Automatic Shaka Samvat, Vikram Samvat & Samvatsar (Changes on Gudhi Padwa / Chaitra) ---
function getSmartSamvatAndSamvatsar(dateObj, lunarMonthMarathi) {
    const yyyy = dateObj.getUTCFullYear();
    const mm = dateObj.getUTCMonth() + 1;
    const dd = dateObj.getUTCDate();

    const preNewYearMonths = ["मार्गशीर्ष", "पौष", "माघ", "फाल्गुन"];
    let isBeforeGudhiPadwa = false;

    if (mm <= 4) {
        if (lunarMonthMarathi) {
            isBeforeGudhiPadwa = preNewYearMonths.some(m => lunarMonthMarathi.includes(m));
        } else {
            isBeforeGudhiPadwa = (mm < 3) || (mm === 3 && dd < 22);
        }
    }

    const shaka = isBeforeGudhiPadwa ? (yyyy - 79) : (yyyy - 78);
    const vikram = shaka + 135;
    let samvatsarIdx = (shaka + 11) % 60;
    if (samvatsarIdx < 0) samvatsarIdx += 60;

    return {
        samvatsar: samvatsarArr[samvatsarIdx],
        shaka_samvat: toMarathiDigits(shaka),
        vikram_samvat: toMarathiDigits(vikram)
    };
}

// --- Astronomical Sayana (Tropical) Sun Longitude for IST Date & Time ---
function getSayanaSunLongitude(dateKey, timeStrIST = "06:30") {
    const [yyyy, mm, dd] = dateKey.split('-').map(Number);
    const timeParts = String(timeStrIST || "06:30").split(':').map(Number);
    const hh = Number.isFinite(timeParts[0]) ? timeParts[0] : 6;
    const mn = Number.isFinite(timeParts[1]) ? timeParts[1] : 30;

    const utcMs = Date.UTC(yyyy, mm - 1, dd, hh, mn, 0) - (5.5 * 60 * 60 * 1000);
    const dt = new Date(utcMs);

    let y = dt.getUTCFullYear();
    let m = dt.getUTCMonth() + 1;
    const d = dt.getUTCDate() + (dt.getUTCHours() + dt.getUTCMinutes() / 60 + dt.getUTCSeconds() / 3600) / 24;

    if (m <= 2) {
        y -= 1;
        m += 12;
    }

    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;

    const T = (jd - 2451545.0) / 36525.0;
    let L0 = (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;
    if (L0 < 0) L0 += 360;

    let M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) % 360;
    if (M < 0) M += 360;
    const MRad = M * Math.PI / 180;

    const C =
        (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(MRad) +
        (0.019993 - 0.000101 * T) * Math.sin(2 * MRad) +
        0.000289 * Math.sin(3 * MRad);

    let trueLong = (L0 + C) % 360;
    if (trueLong < 0) trueLong += 360;

    const omega = (125.04 - 1934.136 * T) * Math.PI / 180;
    let appLong = (trueLong - 0.00569 - 0.00478 * Math.sin(omega)) % 360;
    if (appLong < 0) appLong += 360;

    return appLong;
}

function getAyanAndRituFromLon(lon) {
    const ayan = (lon >= 90 && lon < 270) ? "दक्षिणायन" : "उत्तरायण";
    let ritu = "सौर हेमंत";

    if (lon >= 270 && lon < 330) {
        ritu = "सौर शिशिर";
    } else if (lon >= 330 || lon < 30) {
        ritu = "सौर वसंत";
    } else if (lon >= 30 && lon < 90) {
        ritu = "सौर ग्रीष्म";
    } else if (lon >= 90 && lon < 150) {
        ritu = "सौर वर्षा";
    } else if (lon >= 150 && lon < 210) {
        ritu = "सौर शरद";
    } else {
        ritu = "सौर हेमंत";
    }

    return { ayan, ritu };
}

// --- Date Panchang Next-Sunrise Sayana Logic (with Auto Transition Dinvishesh) ---
function getDatePanchangAyanRitu(currentKey, currSunrise, nextKey, nextSunrise) {
    const lonCurr = getSayanaSunLongitude(currentKey, currSunrise);
    const lonNext = getSayanaSunLongitude(nextKey, nextSunrise);

    const curr = getAyanAndRituFromLon(lonCurr);
    const next = getAyanAndRituFromLon(lonNext);

    const autoEvents = [];
    if (next.ayan !== curr.ayan) {
        autoEvents.push(next.ayan === "उत्तरायण" ? "उत्तरायणारंभ" : "दक्षिणायनारंभ");
    }
    if (next.ritu !== curr.ritu) {
        autoEvents.push(`${next.ritu} ऋतू प्रारंभ`);
    }

    return {
        ayan: next.ayan,
        ritu: next.ritu,
        autoEvents
    };
}

// --- Date Panchang Aligned Daytime Agnivas Logic ---
function toPanchangMinutes(timeStr) {
    if (!timeStr || !String(timeStr).includes(':')) return null;
    const parts = String(timeStr).trim().split(':');
    const h = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    if (isNaN(h) || isNaN(m)) return null;
    return ((h < 5) ? (h + 24) : h) * 60 + m;
}

function formatMinutesToHHMM(totalMins) {
    const h = Math.floor(totalMins / 60);
    const m = totalMins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function subtractTimeInterval(intervals, blockStart, blockEnd) {
    if (blockStart === null || blockEnd === null || blockEnd <= blockStart) return intervals;
    const result = [];
    for (const [s, e] of intervals) {
        if (blockEnd <= s || blockStart >= e) {
            result.push([s, e]);
        } else {
            if (s < blockStart) result.push([s, blockStart]);
            if (e > blockEnd) result.push([blockEnd, e]);
        }
    }
    return result;
}

function calculateAgnivas({ weekday, paksha, tithi, tithiEnd, tithiNext, sunrise, sunset, yog, yogEnd, yogNext, karan, karanEnd, karanNext, karan2End }) {
    const tithiNumMap = {
        "प्रतिपदा": 1, "द्वितीया": 2, "तृतीया": 3, "चतुर्थी": 4, "पंचमी": 5,
        "षष्ठी": 6, "सप्तमी": 7, "अष्टमी": 8, "नवमी": 9, "दशमी": 10,
        "एकादशी": 11, "द्वादशी": 12, "त्रयोदशी": 13, "चतुर्दशी": 14,
        "पौर्णिमा": 15, "अमावस्या": 30
    };
    const weekdayNumMap = {
        "रविवार": 1, "सोमवार": 2, "मंगळवार": 3, "बुधवार": 4,
        "गुरुवार": 5, "शुक्रवार": 6, "शनिवार": 7
    };

    const varNum = weekdayNumMap[weekday];
    if (!varNum || !tithi || !tithiNumMap[tithi]) return "नाही";

    const getTithiNum = (tName, pName) => {
        if (tName === "पौर्णिमा") return 15;
        if (tName === "अमावस्या") return 30;
        const base = tithiNumMap[tName];
        if (!base) return null;
        return pName === "शुक्ल" ? base : base + 15;
    };

    const isPrithviAgnivas = (tNum) => {
        if (tNum === null) return false;
        const rem = (tNum + varNum + 1) % 4;
        return rem === 0 || rem === 3;
    };

    const srMins = toPanchangMinutes(sunrise) ?? 390;
    const ssMins = toPanchangMinutes(sunset) ?? 1080;
    const tEndMins = toPanchangMinutes(tithiEnd);

    const t1Num = getTithiNum(tithi, paksha);
    const nextPaksha = (tithi === "पौर्णिमा" || tithi === "अमावस्या")
        ? (paksha === "शुक्ल" ? "कृष्ण" : "शुक्ल")
        : paksha;
    const t2Num = tithiNext ? getTithiNum(tithiNext, nextPaksha) : null;

    const a1 = isPrithviAgnivas(t1Num);
    const a2 = isPrithviAgnivas(t2Num);

    // Step 1: Daytime window [sunrise, sunset] based on Tithi + Weekday formula
    let intervals = [];
    if (tEndMins === null || tEndMins >= ssMins) {
        if (a1) intervals.push([srMins, ssMins]);
    } else if (tEndMins <= srMins) {
        if (a2) intervals.push([srMins, ssMins]);
    } else {
        if (a1 && a2) intervals.push([srMins, ssMins]);
        else if (a1) intervals.push([srMins, tEndMins]);
        else if (a2) intervals.push([tEndMins, ssMins]);
    }

    // Step 2: Exclude Mahapat Yogas (Vyatipat & Vaidhriti)
    const badYogs = new Set(["व्यतीपात", "वैधृती"]);
    const yEndMins = toPanchangMinutes(yogEnd);
    if (badYogs.has(yog)) {
        const blockEnd = Math.min(yEndMins ?? ssMins, ssMins);
        intervals = subtractTimeInterval(intervals, srMins, blockEnd);
    }
    if (badYogs.has(yogNext) && yEndMins !== null && yEndMins < ssMins) {
        intervals = subtractTimeInterval(intervals, Math.max(yEndMins, srMins), ssMins);
    }

    // Step 3: Exclude Bhadra (Vishti Karan)
    const kEndMins = toPanchangMinutes(karanEnd);
    if (karan === "भद्रा") {
        const blockEnd = Math.min(kEndMins ?? ssMins, ssMins);
        intervals = subtractTimeInterval(intervals, srMins, blockEnd);
    }
    if (karanNext === "भद्रा" && kEndMins !== null && kEndMins < ssMins) {
        let k2EndMins = toPanchangMinutes(karan2End);
        if (k2EndMins === null) {
            k2EndMins = (tEndMins !== null && tEndMins > kEndMins) ? tEndMins : ssMins;
        }
        intervals = subtractTimeInterval(intervals, Math.max(kEndMins, srMins), Math.min(k2EndMins, ssMins));
    }

    // Remove negligible slivers (< 5 mins)
    intervals = intervals.filter(([s, e]) => (e - s) >= 5);
    if (intervals.length === 0) return "नाही";

    if (intervals.length === 1) {
        const [s, e] = intervals[0];
        if (s <= srMins && e >= ssMins) return "संपूर्ण दिवस";
        if (s <= srMins) return `${formatMinutesToHHMM(e)} पर्यंत`;
        if (e >= ssMins) return `${formatMinutesToHHMM(s)} नंतर`;
        return `${formatMinutesToHHMM(s)} ते ${formatMinutesToHHMM(e)}`;
    }

    return intervals.map(([s, e]) => {
        if (s <= srMins) return `${formatMinutesToHHMM(e)} पर्यंत`;
        if (e >= ssMins) return `${formatMinutesToHHMM(s)} नंतर`;
        return `${formatMinutesToHHMM(s)} ते ${formatMinutesToHHMM(e)}`;
    }).join(", ");
}

function getSmartGuruRashi(dateObj) {
    const time = dateObj.getTime();
    if (time < new Date('2026-10-31').getTime()) return "कर्क";
    if (time < new Date('2027-01-25').getTime()) return "सिंह";
    if (time < new Date('2027-06-26').getTime()) return "कर्क";
    if (time < new Date('2027-11-26').getTime()) return "सिंह";
    if (time < new Date('2028-02-28').getTime()) return "कन्या";
    if (time < new Date('2028-07-24').getTime()) return "सिंह";
    if (time < new Date('2028-12-26').getTime()) return "कन्या";
    if (time < new Date('2029-03-29').getTime()) return "तूळ";
    return "तूळ";
}

function translate(category, word) {
    if (!word) return "";
    let clean = String(word).trim();
    return marathiMapping[category][clean] || clean;
}

function getNextTithi(current, paksha) {
    if (!current) return "";
    let clean = current.trim();
    const t = ["प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी"];
    let idx = t.indexOf(clean);
    if (idx !== -1) {
        if (idx === 13) return paksha === "शुक्ल" ? "पौर्णिमा" : "अमावस्या";
        return t[idx + 1];
    }
    if (clean === "पौर्णिमा" || clean === "अमावस्या") return "प्रतिपदा";
    return "";
}

function getNextItem(current, arr) {
    if (!current) return "";
    let clean = current.trim();
    let idx = arr.indexOf(clean);
    return (idx !== -1) ? arr[(idx + 1) % arr.length] : "";
}

function formatTime(timeStr) {
    if (!timeStr) return "";
    const parts = timeStr.split(':');
    if (parts.length >= 2) return `${parts[0].padStart(2, '0')}:${parts[1]}`;
    return timeStr;
}

function parseVedAstroMoonrise(reqDateStr, vedAstroTimeStr) {
    if (!vedAstroTimeStr) return "";
    const parts = String(vedAstroTimeStr).trim().split(' ');
    if (parts.length < 2) return "";
    const timePart = parts[0]; 
    const datePart = parts[1]; 
    let [h, m] = timePart.split(':').map(Number);
    if (datePart !== reqDateStr) {
        h += 24;
    }
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// --- Minus 7 Minutes Logic for Date Panchang Alignment ---
function subtractMinutes(timeStr, minsToSubtract) {
    if (!timeStr) return "";
    let prefix = "";
    if (timeStr.startsWith("पु. दि ")) {
        prefix = "पु. दि ";
        timeStr = timeStr.replace("पु. दि ", "");
    }
    
    let [h, m] = timeStr.split(':').map(Number);
    let totalMins = (h * 60) + m;
    totalMins -= minsToSubtract;
    
    if (totalMins < 0) totalMins += (24 * 60);
    
    let newH = Math.floor(totalMins / 60);
    let newM = totalMins % 60;
    
    return prefix + `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
}

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function fetchRawData(dateObj) {
    const yyyy = dateObj.getUTCFullYear();
    const mm = dateObj.getUTCMonth() + 1;
    const dd = dateObj.getUTCDate();
    const ddStr = String(dd).padStart(2, '0');
    const mmStr = String(mm).padStart(2, '0');
    const formattedDate = `${ddStr}-${mmStr}-${yyyy}`;
    const reqDateStr = `${ddStr}/${mmStr}/${yyyy}`; 

    let freeAstro = null;
    let sunriseTime = "06:30"; 
    
    try {
        const faPayload = { year: yyyy, month: mm, day: dd, hour: 7, minute: 0, second: 0, lat: 19.07609, lng: 72.877426, tz: 5.5 };
        const res = await fetch("https://api.freeastroapi.com/api/v2/vedic/panchang", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json", "x-api-key": API_KEY },
            body: JSON.stringify(faPayload)
        });
        if (res.ok) {
            freeAstro = await res.json();
            if(freeAstro && freeAstro.sunrise) {
                sunriseTime = formatTime(freeAstro.sunrise);
            }
        }
    } catch (e) { console.error("FreeAstro Error:", e.message); }

    await delay(1500);

    const vedAstroPayload = {
        "Time": {
            "StdTime": `${sunriseTime} ${reqDateStr} +05:30`,
            "Location": { "Name": "Mumbai", "Latitude": 18.969, "Longitude": 72.821 }
        },
        "Ayanamsa": "RAMAN"
    };

    let finalMoonrise = "";
    try {
        const mrRes = await fetch("https://vedastro.zaishi.net/api/Calculate/MoonriseTime", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(vedAstroPayload)
        });
        if (mrRes.ok) {
            const mrJson = await mrRes.json();
            if (mrJson.Status === "Pass" && mrJson.Payload && mrJson.Payload.MoonriseTime) {
                finalMoonrise = parseVedAstroMoonrise(reqDateStr, mrJson.Payload.MoonriseTime.StdTime);
            }
        }
    } catch (e) { console.error("VedAstro Error:", e.message); }

    return { formattedDate, freeAstro, finalMoonrise };
}

async function updatePanchang() {
    let existingData = {};
    if (fs.existsSync(PANCHANG_FILE)) existingData = JSON.parse(fs.readFileSync(PANCHANG_FILE, 'utf8'));

    const now = new Date();
    const today = new Date(now.getTime() + (5.5 * 60 * 60 * 1000));
    
    const offsets = [-1, 0, 1, 2]; // 4 days offset implementation
    let finalData = {};

    const fetchOffsets = [-1, 0, 1, 2, 3]; // One extra day to evaluate moonrise & next-sunrise ayan/ritu

    const allFetched = {};
    for (const offset of fetchOffsets) {
        let d = new Date(today.getTime());
        d.setUTCDate(today.getUTCDate() + offset);
        const k = d.toISOString().split('T')[0];
        
        const fetchDateObj = new Date(k + "T12:00:00Z"); 
        
        console.log(`Data fetch hot ahe: ${k}...`);
        allFetched[k] = await fetchRawData(fetchDateObj);
        await delay(1500);
    }

    for (let i = 0; i < offsets.length; i++) {
        let d = new Date(today.getTime());
        d.setUTCDate(today.getUTCDate() + offsets[i]);
        const currentKey = d.toISOString().split('T')[0];
        
        let nextD = new Date(currentKey + "T12:00:00Z");
        nextD.setUTCDate(nextD.getUTCDate() + 1);
        const nextKey = nextD.toISOString().split('T')[0];

        const dateObj = new Date(currentKey + "T12:00:00Z");
        const cur = allFetched[currentKey];
        const nxt = allFetched[nextKey];

        if (!cur || !cur.freeAstro) {
            if (existingData[currentKey]) finalData[currentKey] = existingData[currentKey];
            continue;
        }

        const fa = cur.freeAstro;
        const karanObj = (fa.karanas && fa.karanas.length > 0) ? fa.karanas[0] : null;
        const karan2Obj = (fa.karanas && fa.karanas.length > 1) ? fa.karanas[1] : null;

        const weekdayMarathi = translate("weekdays", fa.weekday?.name);
        const pakshaMarathi = translate("paksha", fa.tithi?.paksha);
        const currentTithi = translate("tithi", fa.tithi?.name);
        const tithiEnd = formatTime(fa.tithi?.ends_at);
        const tithiNext = getNextTithi(currentTithi, pakshaMarathi);

        const yogMarathi = translate("yog", fa.yoga?.name);
        const yogEnd = formatTime(fa.yoga?.ends_at);
        const yogNext = getNextItem(yogMarathi, yogArr);

        const karanMarathi = translate("karan", karanObj?.name);
        const karanEnd = formatTime(karanObj?.ends_at);
        const karanNext = getNextItem(karanMarathi, karanArr);
        const karan2End = formatTime(karan2Obj?.ends_at);
        
        let rawFinalMoonrise = "";
        if (cur.finalMoonrise && fa.sunrise) {
            let [ch, cm] = cur.finalMoonrise.split(':').map(Number);
            let [sh, sm] = formatTime(fa.sunrise).split(':').map(Number);
            
            let isCurBeforeSunrise = (ch < sh) || (ch === sh && cm < sm);
            
            if (currentTithi === "अमावस्या") {
                if (nxt && nxt.finalMoonrise) {
                    let [nh, nm] = nxt.finalMoonrise.split(':').map(Number);
                    if (nh >= 24) nh -= 24; 
                    rawFinalMoonrise = `पु. दि ${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
                }
            } else if (isCurBeforeSunrise) {
                if (nxt && nxt.finalMoonrise) {
                    let [nh, nm] = nxt.finalMoonrise.split(':').map(Number);
                    if (nh < 24) nh += 24;
                    rawFinalMoonrise = `${nh}:${String(nm).padStart(2, '0')}`;
                }
            } else {
                rawFinalMoonrise = cur.finalMoonrise;
            }
        }

        // Apply -7 minutes adjustment
        let adjustedMoonrise = subtractMinutes(rawFinalMoonrise, 7);

        // Automatic Sunrise, Sunset, Ayan, Saur Ritu & Transition Dinvishesh (Date Panchang Next-Sunrise Rule)
        const currSunrise = formatTime(fa.sunrise) || "06:30";
        const currSunset = formatTime(fa.sunset) || "18:20";
        const nextSunrise = (nxt && nxt.freeAstro && nxt.freeAstro.sunrise)
            ? formatTime(nxt.freeAstro.sunrise)
            : currSunrise;

        const lunarMonthMarathi = translate("lunarMonth", fa.lunar_month?.name);
        const samvatInfo = getSmartSamvatAndSamvatsar(dateObj, lunarMonthMarathi);
        const ayanRituInfo = getDatePanchangAyanRitu(currentKey, currSunrise, nextKey, nextSunrise);

        // Automatic Date Panchang Aligned Agnivas
        const agnivas = calculateAgnivas({
            weekday: weekdayMarathi,
            paksha: pakshaMarathi,
            tithi: currentTithi,
            tithiEnd,
            tithiNext,
            sunrise: currSunrise,
            sunset: currSunset,
            yog: yogMarathi,
            yogEnd,
            yogNext,
            karan: karanMarathi,
            karanEnd,
            karanNext,
            karan2End
        });

        // Merge static dinvishesh with automatic Ayan/Ritu start events (no duplicates)
        const baseDinVishesh = dinvisheshData[cur.formattedDate] || "";
        const dinVisheshParts = baseDinVishesh ? [baseDinVishesh] : [];
        for (const ev of ayanRituInfo.autoEvents) {
            if (!baseDinVishesh.includes(ev)) {
                dinVisheshParts.push(ev);
            }
        }
        const finalDinVishesh = dinVisheshParts.join(", ");

        finalData[currentKey] = {
            "date": cur.formattedDate,
            "weekday": weekdayMarathi,
            "tithi": currentTithi,
            "tithi_end": tithiEnd,
            "tithi_next": tithiNext,
            "paksha": pakshaMarathi,
            "nakshatra": translate("nakshatra", fa.nakshatra?.name),
            "nakshatra_end": formatTime(fa.nakshatra?.ends_at),
            "nakshatra_next": getNextItem(translate("nakshatra", fa.nakshatra?.name), nakshatraArr),
            "yog": yogMarathi,
            "yog_time": yogEnd,
            "yog_next": yogNext,
            "karan": karanMarathi,
            "karan_end": karanEnd,
            "karan_next": karanNext,
            "moon_rashi": translate("rashi", fa.request_time_panchang?.moon_sign?.name),
            "sun_rashi": translate("rashi", fa.request_time_panchang?.sun_sign?.name),
            "guru_rashi": getSmartGuruRashi(dateObj),
            "lunar_month": lunarMonthMarathi,
            "samvatsar": samvatInfo.samvatsar,
            "shaka_samvat": samvatInfo.shaka_samvat,
            "vikram_samvat": samvatInfo.vikram_samvat,
            "ayan": ayanRituInfo.ayan,
            "ritu": ayanRituInfo.ritu,
            "sunrise": currSunrise,
            "sunset": currSunset,
            "moonrise": adjustedMoonrise,
            "moonset": "", 
            "rahukaal": `${formatTime(fa.rahu_kalam?.start)} ते ${formatTime(fa.rahu_kalam?.end)}`,
            "agnivas": agnivas,
            "din_vishesh": finalDinVishesh,
            "location": "Mumbai",
            "is_manual_override": false
        };
    }

    fs.writeFileSync(PANCHANG_FILE, JSON.stringify(finalData, null, 2), 'utf8');
    console.log("Automatic Agnivas, Saur Ritu, Ayan, Samvatsar, Shaka-Vikram ani Dinvishesh sah Panchang update zale!");
}

updatePanchang();
