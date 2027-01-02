/* ============================================================
   SITE SETTINGS — edit this one file for phone, hours, season,
   Google review links, and (later) the Square ordering URL.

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

  /* Google listing. Swap either URL later if you get a direct
     "write a review" link. Keep them in this one place. */
  googleReviewsUrl: "https://www.google.com/maps?cid=14059942421423517670",
  googleLeaveReviewUrl: "https://www.google.com/maps?cid=14059942421423517670",
  googleListingName: "For the Love of Food Trailer",

  /* Directions and embedded map */
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=3186+MT-83%2C+Seeley+Lake%2C+MT+59868",
  mapEmbedUrl: "https://www.google.com/maps?q=3186+MT-83,+Seeley+Lake,+MT+59868&output=embed",

  /* ONLINE ORDERING
     Leave this blank for now. Every Order Now button opens the phone
     dialer so people can call to order.
     When Square Online is ready, paste the full ordering URL
     between the quotes, for example:
     squareOrderUrl: "https://thebigredtrailer.square.site",
     Every Order Now button will switch to that Square link. */
  squareOrderUrl: ""
};
