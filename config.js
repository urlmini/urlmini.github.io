// ===============================
// Url Mini config
// ===============================

const SUPPORT_URL =
   "https://t.me/SnappQuest/42";

// Link shortener
// Database SHORTS with headers: date | code | url | user | track
const SHORTS = {
  SHEET_ID: "1ZUUmPDQGseg5bGEagOeFy89akZRtFQAIm5MksrGOrtw",
  API_KEY: "AIzaSyCs8fSiITdfU4WyZRgKsWRlbhAKeJaVC0Q",
  RANGE: "SHORTS!A:E",
  GO_URL: "https://urlmini.github.io",

  // Existing form used for creating short links
  FORM: {
    ACTION: "https://docs.google.com/forms/d/e/1FAIpQLSdGOvrH7mRsviL6U8H8qYS8cy9-sijgyLfR4fAg4i3vF8fdag/formResponse",
    FIELDS: {
      code: "entry.1136799663",
      url: "entry.314328174",
      user: "entry.1530086966",
      track: "entry.32107167"
    }
  },

  // Separate Form + response data used only for visit analytics
  ANALYTICS: {
    SHEET_ID: "1Ccvrf7d3SzFfGVRMgMMAHpTxHy9wOwyUiWe7nZblYZg",

    FORM_ACTION: "https://docs.google.com/forms/d/e/1FAIpQLSewlxOmH5mnGR78nNaIHiMBHi9gXRStCZneloyNjCdMTcn76w/formResponse",

    FIELDS: {
      code: "entry.1136799663",
      url: "entry.314328174",
      user: "entry.1530086966"
    }
  }
};
