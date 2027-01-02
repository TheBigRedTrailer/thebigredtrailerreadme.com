/* ============================================================
   SITE SETTINGS — edit this one file for phone, hours, season,
   Google review links, and the Square ordering URLs.

   After you change something here, save the file and refresh
   the website. Both pages read these settings.
   ============================================================ */

window.SITE = {
  /* Phone for calls and texts */
  phoneDisplay: "(406) 250-4383",
  phoneTel: "tel:+14062504383",
  phoneSms: "sms:+14062504383",

  /* Where we are, all summer */
  address: "3186 MT State Highway 83 N, Seeley Lake, MT 59868",
  addressShort: "3186 MT-83, Seeley Lake, MT",

  /* Hours and season — keep these loose and easy to update */
  hours: "9am to 8pm daily",
  hoursNote: "Sometimes closed on a Tue or Wed.",
  season: "Early June to mid-September",

  /* OFF-SEASON SWITCH
     true  = closed for winter. Hero Order becomes "See the Menu".
             The menu-intro button and the header order buttons hide,
             because the nav already has a Menu link.
             Menu cards say "Opens in June" and do not open Square.
     false = open for the season. Order buttons and Square links come back.
     On opening day, set seasonClosed to false and save this file. */
  seasonClosed: true,
  reopenText: "Back in June 2027",

  /* ORDER AHEAD
     Shown in both seasons. {minutes} is replaced with prepMinutes.
     Closed lines are used while seasonClosed is true. */
  prepMinutes: 15,
  orderAheadLine: "Passing through? Order ahead and it'll be hot and ready in about {minutes} minutes.",
  orderAheadMenuLine: "Skip the line: order online, pick up at the window in about {minutes} minutes.",
  orderAheadClosedLine: "Passing through this summer? Order ahead and it'll be hot and ready in about {minutes} minutes.",
  orderAheadClosedMenuLine: "Online ordering opens in June. Order ahead and pick up at the window in about {minutes} minutes.",

  /* Google listing. Swap either URL later if you get a direct
     "write a review" link. Keep them in this one place. */
  googleReviewsUrl: "https://www.google.com/maps?cid=14059942421423517670",
  googleLeaveReviewUrl: "https://www.google.com/maps?cid=14059942421423517670",
  googleListingName: "For the Love of Food Trailer",

  /* Directions and embedded map */
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=3186+MT-83%2C+Seeley+Lake%2C+MT+59868",
  mapEmbedUrl: "https://www.google.com/maps?q=3186+MT-83,+Seeley+Lake,+MT+59868&output=embed",

  /* ONLINE ORDERING
     Every Order Now button opens this Square ordering page while
     seasonClosed is false. Kept here for opening day. */
  squareOrderUrl: "https://thebigredtrailer.square.site/s/order",

  /* Menu cards. The name must match the card title on the homepage.
     Lemonade and the drinks open the main order page.
     These URLs stay here while the trailer is closed. */
  squareItemUrls: {
    "The Grizzly 406": "https://thebigredtrailer.square.site/product/grizzly-406/P2BRPIZCMPWWJWCLFXDZGU7A",
    "The All-American": "https://thebigredtrailer.square.site/product/all-american/ZELAMPTZHS2TG6CJ6OBJUIMT",
    "The Seeley Lake": "https://thebigredtrailer.square.site/product/seeley-lake/TQPCMU2QRKOX662CU26WJOFB",
    "The Bigfoot": "https://thebigredtrailer.square.site/product/bigfoot/MJXSU5EZ335ASUCESV7HE5LO",
    "The Lumberjack": "https://thebigredtrailer.square.site/product/lumberjack/2C5PXBUJIO2EE7KBRWGU64TC",
    "The Littlefoot": "https://thebigredtrailer.square.site/product/littlefoot/WSVKIRWAQJF7EWXSFYK7BN5E",
    "Big Red's Sweet Pork Tacos": "https://thebigredtrailer.square.site/product/big-red-s-sweet-pork-tacos/AAW45Y3RSUTR7OFCIBM4FAPX",
    "Breakfast Sunrise": "https://thebigredtrailer.square.site/product/breakfast-sunrise/4VN6D4TDOBJQKC2EDQV42LEP",
    "Fresh Squeezed Lemonade": "https://thebigredtrailer.square.site/s/order",
    "Unsweet Tea": "https://thebigredtrailer.square.site/s/order",
    "Sweet Tea": "https://thebigredtrailer.square.site/s/order",
    "Flavored Iced Tea": "https://thebigredtrailer.square.site/s/order",
    "Soda": "https://thebigredtrailer.square.site/s/order",
    "Water": "https://thebigredtrailer.square.site/s/order",
    "Carbonated Water": "https://thebigredtrailer.square.site/s/order"
  }
};
