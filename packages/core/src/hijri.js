export function getBengaliDate(date) {
  const month = date.getMonth();
  const day = date.getDate();

  const banglaMonths = [
    'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র', 'বৈশাখ', 'জ্যৈষ্ঠ',
    'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ'
  ];

  let bnDay = day;
  let bnMonthIdx = 0;

  if (month === 0) {
    bnMonthIdx = day < 15 ? 0 : 1;
    bnDay = day < 15 ? day + 16 : day - 14;
  } else if (month === 1) {
    bnMonthIdx = day < 14 ? 1 : 2;
    bnDay = day < 14 ? day + 17 : day - 13;
  } else if (month === 2) {
    bnMonthIdx = day < 15 ? 2 : 3;
    bnDay = day < 15 ? day + 14 : day - 14;
  } else if (month === 3) {
    bnMonthIdx = day < 14 ? 3 : 4;
    bnDay = day < 14 ? day + 17 : day - 13;
  } else if (month === 4) {
    bnMonthIdx = day < 15 ? 4 : 5;
    bnDay = day < 15 ? day + 17 : day - 14;
  } else if (month === 5) {
    bnMonthIdx = day < 15 ? 5 : 6;
    bnDay = day < 15 ? day + 17 : day - 14;
  } else if (month === 6) {
    bnMonthIdx = day < 16 ? 6 : 7;
    bnDay = day < 16 ? day + 15 : day - 15;
  } else if (month === 7) {
    bnMonthIdx = day < 16 ? 7 : 8;
    bnDay = day < 16 ? day + 16 : day - 15;
  } else if (month === 8) {
    bnMonthIdx = day < 16 ? 8 : 9;
    bnDay = day < 16 ? day + 15 : day - 15;
  } else if (month === 9) {
    bnMonthIdx = day < 16 ? 9 : 10;
    bnDay = day < 16 ? day + 15 : day - 15;
  } else if (month === 10) {
    bnMonthIdx = day < 16 ? 10 : 11;
    bnDay = day < 16 ? day + 15 : day - 15;
  } else {
    bnMonthIdx = day < 16 ? 11 : 0;
    bnDay = day < 16 ? day + 15 : day - 15;
  }

  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const bnDayStr = bnDay
    .toString()
    .split('')
    .map((digit) => bnDigits[parseInt(digit, 10)])
    .join('');

  return `${bnDayStr} ${banglaMonths[bnMonthIdx]}`;
}

export function getHijriDate(date, adjustmentDays = 0) {
  const adjustedDate = new Date(date.getTime() + adjustmentDays * 86400000);
  let y = adjustedDate.getFullYear();
  let m = adjustedDate.getMonth() + 1;
  const d = adjustedDate.getDate();

  if (m < 3) {
    y -= 1;
    m += 12;
  }

  const a = Math.floor(y / 100);
  const b = Math.floor(a / 4);
  const c = 2 - a + b;
  const e = Math.floor(365.25 * (y + 4716));
  const f = Math.floor(30.6001 * (m + 1));
  const jd = c + d + e + f - 1524.5;

  const epoch = 1948439.5;
  const cycle = 10631;
  const cycleYears = 30;

  let diff = jd - epoch;
  let cycleCount = Math.floor(diff / cycle);
  let yearInCycle = 0;

  diff = diff % cycle;
  if (diff < 0) {
    diff += cycle;
    cycleCount -= 1;
  }

  const leapYears = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29];
  let days = 0;
  for (let i = 1; i <= cycleYears; i++) {
    const isLeap = leapYears.includes(i);
    const yearDays = isLeap ? 355 : 354;
    if (days + yearDays > diff) {
      yearInCycle = i;
      break;
    }
    days += yearDays;
  }

  const hijriYear = cycleCount * cycleYears + yearInCycle;
  const daysInYear = diff - days;

  const hijriMonths = [
    'Muharram', 'Safar', "Rabi' al-Awwal", "Rabi' al-Thani",
    'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
    'Ramadan', 'Shawwal', "Dhu al-Qa'dah", 'Dhu al-Hijjah'
  ];

  let hijriMonthIdx = 0;
  let monthDays = 30;
  let accumulatedDays = 0;

  for (let i = 0; i < 12; i++) {
    const isLeapYear = leapYears.includes(yearInCycle);
    monthDays = i % 2 === 0 ? 30 : 29;
    if (i === 11 && isLeapYear) monthDays = 30;

    if (accumulatedDays + monthDays > daysInYear) {
      hijriMonthIdx = i;
      break;
    }
    accumulatedDays += monthDays;
  }

  const hijriDay = Math.floor(daysInYear - accumulatedDays) + 1;
  const weekdays = [
    'Yaumul Ahad', 'Yaumul Ithnayn', 'Yaumul Thulatha',
    "Yaumul Arba'a", 'Yaumul Khamis', "Yaumul Jumu'ah", 'Yaumul Sabt'
  ];
  const hijriWeekday = weekdays[adjustedDate.getDay()];

  return `${hijriDay} ${hijriMonths[hijriMonthIdx]} ${hijriYear} H. ${hijriWeekday}`;
}
