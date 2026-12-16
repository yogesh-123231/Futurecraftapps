/**
 * Hidden legal documents, reachable only by direct URL (see lib/routes.js -> hiddenLegalPaths).
 * Replace `sections` with the real policy text for each document.
 */
const placeholder = [
  { heading: "Overview", text: "Add the full text of this document here." },
];

export const legalDocs = {
  "easytable-privacy": { app: "EasyTable", title: "Privacy Policy", sections: placeholder },
  "markeasy-terms": { app: "MarkEasy", title: "Terms of Use", sections: placeholder },
  "markeasy-privacy": { app: "MarkEasy", title: "Privacy Policy", sections: placeholder },
  "shiftwise-privacy": { app: "ShiftWise", title: "Privacy Policy", sections: placeholder },
  "shiftwise-terms": { app: "ShiftWise", title: "Terms of Use", sections: placeholder },
};

export const getLegalDoc = (id) => legalDocs[id];
