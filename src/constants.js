export const DEFAULT_WEDDING_DATA = {
  groomName: "Jerome",
  brideName: "Jomol",
  groomFullName: "Jerome George",
  brideFullName: "Jomol Jonny",
  heroFirstLine: "We joyfully invite you",
  heroSecondLine: "to our wedding",
  heroVenueLine: "St. Francis of Assisi Church Perambra",
  date: "30 December 2026",
  dateDay: "Wednesday",
  dateIso: "2026-12-30T10:30:00",
  muhurthamTime: "10:30 AM",
  storyTitle: "Our Love Story",
  storySubtitle: "HOW IT ALL BEGAN",
  storyHeading: "Two Hearts, One Beautiful Journey",
  storyParagraph1:
    "What began as conversations, slowly turned into a beautiful journey. Through laughter, dreams and quiet moments, we found home in each other.",
  storyParagraph2: "And now, we begin forever.",
  storyQuote: "“Same skies, new beginnings.”",
  family: {
    title: "Our Families",
    subtitle: "WITH LOVE & BLESSINGS",
    groom: {
      heading: "Groom’s Family",
      name: "Jerome George",
      parents: "S/O Mr. George MJ & Mrs. Beena AM",
      siblings: "Siblings: Jithin George",
      address: "Muthukattil (H), Kadiyangadu, Kozhikode",
    },
    bride: {
      heading: "Bride’s Family",
      name: "Jomol Jonny",
      parents: "D/O Mr. PM Jonny & Mrs. Judy Jonny",
      siblings: "Siblings: Leethiya PJ\nBabu Joy",
      address: "Vyppin, Ernakulam",
    },
  },
  scheduleTitle: "Wedding Day",
  scheduleSubtitle: "Wednesday, 30 December 2026",
  eventsTitle: "Events & Venues",
  eventsSubtitle: "WHERE WE'LL CELEBRATE OUR LOVE",
  events: [
    {
      id: "event_1",
      time: "10:30 AM – 11:30 AM",
      title: "Wedding Holy Qurbana",
      subtitle: "Solemnization & Nuptial Blessing",
      venue: "St. Francis of Assisi Church Perambra",
      description: "Solemnization & Nuptial Blessing\n\nSt. Francis of Assisi Church Perambra",
    },
    {
      id: "event_2",
      time: "12:00 PM Onwards",
      title: "Wedding Feast & Reception",
      subtitle: "Celebration with Family & Friends",
      venue: "DAFFODILS Convention centre, Kozhikode",
      description: "Celebration with Family & Friends\n\nDAFFODILS Convention centre, Kozhikode",
    },
  ],
  venues: [
    {
      id: "church",
      tabLabel: "Ceremony · Church",
      eventTitle: "Wedding Holy Qurbana",
      timeRange: "10:30 AM – 11:30 AM",
      name: "St. Francis of Assisi Church Perambra",
      when: "30 December 2026 · 10:30 AM",
      streetAddress: "Wedding Holy Qurbana & Nuptial Blessing",
      locality: "Perambra, Kozhikode, Kerala 673525",
      mapQuery: "St. Francis of Assisi Church, Perambra, Kerala",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=St.+Francis+of+Assisi+Church,+Perambra,+Kerala",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=11.5521,75.7628",
      googleEmbedUrl:
        "https://maps.google.com/maps?q=11.5521,75.7628+(St.+Francis+Church+Perambra)&t=&z=15&ie=UTF8&iwloc=B&output=embed",
      osmEmbedUrl:
        "https://www.openstreetmap.org/export/embed.html?bbox=75.7478%2C11.5371%2C75.7778%2C11.5671&layer=mapnik&marker=11.5521%2C75.7628",
      calendarStart: "20261230T103000",
      calendarEnd: "20261230T113000",
      calendarDetails:
        "Solemn Wedding Holy Qurbana and Nuptial Blessing of Jerome & Jomol.",
    },
    {
      id: "reception",
      tabLabel: "Feast & Reception",
      eventTitle: "Wedding Feast & Reception",
      timeRange: "12:00 PM Onwards",
      name: "DAFFODILS Convention centre",
      when: "30 December 2026 · 12:00 PM Onwards",
      streetAddress: "HQ5X+F8W River Bridge, Perambra",
      locality: "Kozhikode, Kerala 673525",
      mapQuery: "11.55937,75.79857",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=11.55937,75.79857",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=11.55937,75.79857",
      googleEmbedUrl:
        "https://maps.google.com/maps?q=11.55937,75.79857+(DAFFODILS+Convention+Centre)&t=&z=15&ie=UTF8&iwloc=B&output=embed",
      osmEmbedUrl:
        "https://www.openstreetmap.org/export/embed.html?bbox=75.78357%2C11.54437%2C75.81357%2C11.57437&layer=mapnik&marker=11.55937%2C75.79857",
      calendarStart: "20261230T120000",
      calendarEnd: "20261230T160000",
      calendarDetails:
        "Wedding Feast & Reception celebrating Jerome & Jomol.",
    },
  ],
  galleryTitle: "Moments in Time",
  gallerySubtitle: "MEMORIES WOVEN IN LIGHT AND LOVE",
  footerQuote: "BOUND BY DESTINY · BLESSED BY LOVE",
  musicUrl: "/music/love-story-violin.mp3",
  galleryRatio: "portrait",
  galleryFocus: "faces",
  images: {
    coupleStory: "/wedding/photos/photo1.jpg",
    gallery1: "/wedding/photos/photo1.jpg",
    gallery2: "/wedding/photos/photo2.jpg",
    gallery3: "/wedding/photos/photo4.jpg",
    gallery4: "/wedding/photos/photo6.jpg",
  },
  photos: [
    {
      key: "gallery1",
      src: "/wedding/photos/photo1.jpg",
      label: "Our Journey",
      subtitle: "Same skies, new beginnings",
    },
    {
      key: "gallery2",
      src: "/wedding/photos/photo2.jpg",
      label: "Quiet Moments",
      subtitle: "Finding home in each other",
    },
    {
      key: "gallery3",
      src: "/wedding/photos/photo4.jpg",
      label: "Shared Horizon",
      subtitle: "Two paths, one promise",
    },
    {
      key: "gallery4",
      src: "/wedding/photos/photo6.jpg",
      label: "Forever Together",
      subtitle: "And now, we begin forever",
    },
  ],
  sections: {
    countdown: true,
    story: true,
    family: true,
    events: true,
    venue: true,
    gallery: true,
  },
};

export const GALLERY_ITEMS_CONFIG = [
  {
    key: "gallery1",
    label: "Our Journey",
    subtitle: "Same skies, new beginnings",
  },
  {
    key: "gallery2",
    label: "Quiet Moments",
    subtitle: "Finding home in each other",
  },
  {
    key: "gallery3",
    label: "Shared Horizon",
    subtitle: "Two paths, one promise",
  },
  {
    key: "gallery4",
    label: "Forever Together",
    subtitle: "And now, we begin forever",
  },
];
