import type { Theme } from "@/types";

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

export const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export const MONTH_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/** key: "month-day" (1-indexed), value: holiday name */
export const HOLIDAYS: Record<string, string> = {
  "1-1": "New Year's Day",
  "1-26": "Republic Day",
  "3-17": "St. Patrick's Day",
  "4-14": "Dr. Ambedkar Jayanti",
  "5-1": "Labour Day",
  "8-15": "Independence Day",
  "10-2": "Gandhi Jayanti",
  "10-31": "Halloween",
  "11-1": "All Saints' Day",
  "12-25": "Christmas Day",
  "12-31": "New Year's Eve",
};

export const THEMES: Theme[] = [
  {
    id: "ocean",
    label: "Ocean",
    accent: "#2563eb",
    accentLight: "#dbeafe",
    accentDark: "#1d4ed8",
    accentEnd: "#7c3aed",
    noteDot: "#f59e0b",
    dotColor: "#2563eb",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80",
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=900&q=80",
      "https://images.unsplash.com/photo-1475113548554-5a36f1f523d6?w=900&q=80",
      "https://images.unsplash.com/photo-1455156218388-5e61b526818b?w=900&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=80",
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=900&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80",
      "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=900&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900&q=80",
      "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=900&q=80",
      "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=900&q=80",
    ],
  },
  {
    id: "forest",
    label: "Forest",
    accent: "#059669",
    accentLight: "#d1fae5",
    accentDark: "#047857",
    accentEnd: "#0891b2",
    noteDot: "#f59e0b",
    dotColor: "#059669",
    images: [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=80",
      "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=900&q=80",
      "https://images.unsplash.com/photo-1490750967868-88df5691cc63?w=900&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&q=80",
      "https://images.unsplash.com/photo-1414490929659-9a12b7e31907?w=900&q=80",
      "https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?w=900&q=80",
      "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=900&q=80",
      "https://images.unsplash.com/photo-1427694012323-fb5e8b3a39b9?w=900&q=80",
      "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=900&q=80",
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900&q=80",
      "https://images.unsplash.com/photo-1477322524744-0eece9e79640?w=900&q=80",
      "https://images.unsplash.com/photo-1419833173245-f59e1b93f9ee?w=900&q=80",
    ],
  },
  {
    id: "ember",
    label: "Ember",
    accent: "#dc2626",
    accentLight: "#fee2e2",
    accentDark: "#b91c1c",
    accentEnd: "#ea580c",
    noteDot: "#8b5cf6",
    dotColor: "#dc2626",
    images: [
      "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=900&q=80",
      "https://images.unsplash.com/photo-1502209524164-acea936639a2?w=900&q=80",
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=900&q=80",
      "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=900&q=80",
      "https://images.unsplash.com/photo-1417325384643-aac51acc9e5d?w=900&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80",
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900&q=80",
      "https://images.unsplash.com/photo-1467519069003-5a8b99295fa4?w=900&q=80",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=900&q=80",
      "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=900&q=80",
      "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=900&q=80",
    ],
  },
];
