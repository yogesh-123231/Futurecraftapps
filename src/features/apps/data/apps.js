const PLAY = "https://play.google.com/store/apps/details?id=";

export const apps = [
  {
    slug: "excelled",
    name: "Excelled",
    tagline: "Excel Spreadsheet & Table App",
    description: "Excel spreadsheet and table app. A powerful spreadsheet editor and maker for your phone.",
    longDescription:
      "The ultimate Android app for an easy and seamless experience on the go. Excelled is not just an Excel editor; it's your go-to spreadsheet editor and a powerful yet easy spreadsheet maker. Transform your mobile device into a versatile excel sheet maker with a range of features tailored for effortless spreadsheet management.",
    downloads: 1000000,
    downloadsLabel: "10,00,000",
    letter: "E",
    icon: "table",
    mock: "excel",
    playUrl: `${PLAY}com.excel.spreadsheet`,
    features: ["Spreadsheet maker", "Excel editor", "Tables on the go"],
    more: [
      { name: "Invoice Maker", url: `${PLAY}com.invoice.billing.maker` },
      { name: "Inventory Excel Spreadsheet", url: `${PLAY}com.inventory.spreadsheet` },
      { name: "Message Editor & Sender", url: `${PLAY}com.whats.text.editor` },
      { name: "Budget Spreadsheet Planner", url: `${PLAY}com.budget.spreadsheet` },
      { name: "TimetableNotes", url: `${PLAY}com.andromedaAppys.app.NewTimetableNotes` },
    ],
    theme: { bg: "#b9f0c8", accent: "#1f8a4c", ink: "#0b2a17" },
  },
  {
    slug: "upsheet",
    name: "Upsheet",
    tagline: "Google Sheets made easy",
    description: "Google Sheets made easy. Smart forms, barcode scanning and multi-account switching.",
    longDescription:
      "The best solution for managing Google Sheets on your Android device. Effortlessly create and customize spreadsheets, simplify data entry with intuitive forms, and organize information with multiple sub-sheets. Switch between multiple accounts and use sheet templates for barcode scanning, attendance tracking, budgeting and timesheets.",
    downloads: 216000,
    downloadsLabel: "2,16,000",
    letter: "U",
    icon: "bar",
    mock: "scan",
    playUrl: `${PLAY}com.spreadsheet.app`,
    features: ["Barcode scanning", "Multiple accounts", "Smart forms"],
    more: [],
    theme: { bg: "#ffc9c2", accent: "#d23b3b", ink: "#3a1010" },
  },
  {
    slug: "easytable",
    name: "EasyTable",
    tagline: "Timetable & Schedule Maker",
    description: "Timetable and schedule maker for students, teachers and professionals.",
    longDescription:
      "The ultimate timetable app for students, teachers and professionals. Create and share multiple weekly schedules effortlessly, customize tables, add notes and resize with ease. Search, export to Excel or PDF, and switch between vertical and horizontal views, from study routines to work schedules.",
    downloads: 149000,
    downloadsLabel: "1,49,000",
    letter: "T",
    icon: "clock",
    mock: "table",
    playUrl: `${PLAY}com.timetable.notes`,
    features: ["Export to Excel / PDF", "Share timetables", "Vertical & horizontal"],
    more: [],
    theme: { bg: "#d6c9ff", accent: "#5b3fc4", ink: "#1f1450" },
  },
];

export const getAppBySlug = (slug) => apps.find((a) => a.slug === slug);
