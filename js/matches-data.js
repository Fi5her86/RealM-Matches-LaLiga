// بيانات مباريات ريال مدريد - الدوري الإسباني 2025/2026
const matchesData = [
    // أغسطس 2025
    {
        round: 1,
        date: "2025-08-19",
        time: "00:00",
        opponent: "أوساسونا",
        location: "home",
        venue: "البرنابيو",
        month: "أغسطس 2025",
        matchType: "regular"
    },
    {
        round: 2,
        date: "2025-08-24",
        time: "00:30",
        opponent: "أوفييدو",
        location: "away",
        venue: "خارج الملعب",
        month: "أغسطس 2025",
        matchType: "regular"
    },
    {
        round: 3,
        date: "2025-08-30",
        time: "00:30",
        opponent: "مايوركا",
        location: "home",
        venue: "البرنابيو",
        month: "أغسطس 2025",
        matchType: "regular"
    },
    
    // سبتمبر 2025
    {
        round: 4,
        date: "2025-09-13",
        time: "يُحدد",
        opponent: "ريال سوسييداد",
        location: "away",
        venue: "خارج الملعب",
        month: "سبتمبر 2025",
        matchType: "regular"
    },
    {
        round: 5,
        date: "2025-09-20",
        time: "يُحدد",
        opponent: "إسبانيول",
        location: "home",
        venue: "البرنابيو",
        month: "سبتمبر 2025",
        matchType: "regular"
    },
    {
        round: 6,
        date: "2025-09-23",
        time: "يُحدد",
        opponent: "ليفانتي",
        location: "away",
        venue: "خارج الملعب",
        month: "سبتمبر 2025",
        matchType: "regular"
    },
    {
        round: 7,
        date: "2025-09-27",
        time: "يُحدد",
        opponent: "أتلتيكو مدريد",
        location: "away",
        venue: "الميتروبوليتانو",
        month: "سبتمبر 2025",
        matchType: "derby"
    },
    
    // أكتوبر 2025
    {
        round: 8,
        date: "2025-10-04",
        time: "يُحدد",
        opponent: "فياريال",
        location: "home",
        venue: "البرنابيو",
        month: "أكتوبر 2025",
        matchType: "regular"
    },
    {
        round: 9,
        date: "2025-10-18",
        time: "يُحدد",
        opponent: "خيتافي",
        location: "away",
        venue: "خارج الملعب",
        month: "أكتوبر 2025",
        matchType: "regular"
    },
    {
        round: 10,
        date: "2025-10-25",
        time: "يُحدد",
        opponent: "برشلونة",
        location: "home",
        venue: "البرنابيو",
        month: "أكتوبر 2025",
        matchType: "clasico"
    },
    
    // نوفمبر 2025
    {
        round: 11,
        date: "2025-11-01",
        time: "يُحدد",
        opponent: "فالنسيا",
        location: "home",
        venue: "البرنابيو",
        month: "نوفمبر 2025",
        matchType: "regular"
    },
    {
        round: 12,
        date: "2025-11-08",
        time: "يُحدد",
        opponent: "رايو فاييكانو",
        location: "away",
        venue: "خارج الملعب",
        month: "نوفمبر 2025",
        matchType: "regular"
    },
    {
        round: 13,
        date: "2025-11-22",
        time: "يُحدد",
        opponent: "إلتشي",
        location: "away",
        venue: "خارج الملعب",
        month: "نوفمبر 2025",
        matchType: "regular"
    },
    {
        round: 14,
        date: "2025-11-29",
        time: "يُحدد",
        opponent: "جيرونا",
        location: "away",
        venue: "خارج الملعب",
        month: "نوفمبر 2025",
        matchType: "regular"
    },
    
    // ديسمبر 2025
    {
        round: 15,
        date: "2025-12-06",
        time: "يُحدد",
        opponent: "سلتا فيغو",
        location: "home",
        venue: "البرنابيو",
        month: "ديسمبر 2025",
        matchType: "regular"
    },
    {
        round: 16,
        date: "2025-12-13",
        time: "يُحدد",
        opponent: "ألافيس",
        location: "away",
        venue: "خارج الملعب",
        month: "ديسمبر 2025",
        matchType: "regular"
    },
    {
        round: 17,
        date: "2025-12-20",
        time: "يُحدد",
        opponent: "إشبيلية",
        location: "home",
        venue: "البرنابيو",
        month: "ديسمبر 2025",
        matchType: "regular"
    },
    
    // يناير 2026
    {
        round: 18,
        date: "2026-01-03",
        time: "يُحدد",
        opponent: "ريال بيتيس",
        location: "home",
        venue: "البرنابيو",
        month: "يناير 2026",
        matchType: "regular"
    },
    {
        round: 19,
        date: "2026-01-10",
        time: "يُحدد",
        opponent: "أتلتيك بيلباو",
        location: "away",
        venue: "خارج الملعب",
        month: "يناير 2026",
        matchType: "regular"
    },
    {
        round: 20,
        date: "2026-01-17",
        time: "يُحدد",
        opponent: "ليفانتي",
        location: "home",
        venue: "البرنابيو",
        month: "يناير 2026",
        matchType: "regular"
    },
    {
        round: 21,
        date: "2026-01-24",
        time: "يُحدد",
        opponent: "فياريال",
        location: "away",
        venue: "خارج الملعب",
        month: "يناير 2026",
        matchType: "regular"
    },
    {
        round: 22,
        date: "2026-01-31",
        time: "يُحدد",
        opponent: "رايو فاييكانو",
        location: "home",
        venue: "البرنابيو",
        month: "يناير 2026",
        matchType: "regular"
    },
    
    // فبراير 2026
    {
        round: 23,
        date: "2026-02-07",
        time: "يُحدد",
        opponent: "فالنسيا",
        location: "away",
        venue: "خارج الملعب",
        month: "فبراير 2026",
        matchType: "regular"
    },
    {
        round: 24,
        date: "2026-02-14",
        time: "يُحدد",
        opponent: "ريال سوسييداد",
        location: "home",
        venue: "البرنابيو",
        month: "فبراير 2026",
        matchType: "regular"
    },
    {
        round: 25,
        date: "2026-02-21",
        time: "يُحدد",
        opponent: "أوساسونا",
        location: "away",
        venue: "خارج الملعب",
        month: "فبراير 2026",
        matchType: "regular"
    },
    {
        round: 26,
        date: "2026-02-28",
        time: "يُحدد",
        opponent: "خيتافي",
        location: "home",
        venue: "البرنابيو",
        month: "فبراير 2026",
        matchType: "regular"
    },
    
    // مارس 2026
    {
        round: 27,
        date: "2026-03-07",
        time: "يُحدد",
        opponent: "سلتا فيغو",
        location: "away",
        venue: "خارج الملعب",
        month: "مارس 2026",
        matchType: "regular"
    },
    {
        round: 28,
        date: "2026-03-14",
        time: "يُحدد",
        opponent: "إلتشي",
        location: "home",
        venue: "البرنابيو",
        month: "مارس 2026",
        matchType: "regular"
    },
    {
        round: 29,
        date: "2026-03-21",
        time: "يُحدد",
        opponent: "أتلتيكو مدريد",
        location: "home",
        venue: "البرنابيو",
        month: "مارس 2026",
        matchType: "derby"
    },
    
    // أبريل 2026
    {
        round: 30,
        date: "2026-04-04",
        time: "يُحدد",
        opponent: "مايوركا",
        location: "away",
        venue: "خارج الملعب",
        month: "أبريل 2026",
        matchType: "regular"
    },
    {
        round: 31,
        date: "2026-04-11",
        time: "يُحدد",
        opponent: "جيرونا",
        location: "home",
        venue: "البرنابيو",
        month: "أبريل 2026",
        matchType: "regular"
    },
    {
        round: 32,
        date: "2026-04-18",
        time: "يُحدد",
        opponent: "أتلتيك بيلباو",
        location: "home",
        venue: "البرنابيو",
        month: "أبريل 2026",
        matchType: "regular"
    },
    {
        round: 33,
        date: "2026-04-25",
        time: "يُحدد",
        opponent: "ألافيس",
        location: "home",
        venue: "البرنابيو",
        month: "أبريل 2026",
        matchType: "regular"
    },
    
    // مايو 2026
    {
        round: 34,
        date: "2026-05-02",
        time: "يُحدد",
        opponent: "إسبانيول",
        location: "away",
        venue: "خارج الملعب",
        month: "مايو 2026",
        matchType: "regular"
    },
    {
        round: 35,
        date: "2026-05-09",
        time: "يُحدد",
        opponent: "برشلونة",
        location: "away",
        venue: "كامب نو",
        month: "مايو 2026",
        matchType: "clasico"
    },
    {
        round: 36,
        date: "2026-05-16",
        time: "يُحدد",
        opponent: "أوفييدو",
        location: "home",
        venue: "البرنابيو",
        month: "مايو 2026",
        matchType: "regular"
    },
    {
        round: 37,
        date: "2026-05-23",
        time: "يُحدد",
        opponent: "إشبيلية",
        location: "away",
        venue: "خارج الملعب",
        month: "مايو 2026",
        matchType: "regular"
    },
    {
        round: 38,
        date: "2026-05-30",
        time: "يُحدد",
        opponent: "أتلتيك بيلباو",
        location: "home",
        venue: "البرنابيو",
        month: "مايو 2026",
        matchType: "regular"
    }
];

// تصدير البيانات للاستخدام في الملفات الأخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = matchesData;
}