/*******************************************************************
 * TFMRC Team Directory — config.js
 *******************************************************************/
window.TFMRC_CONFIG = {

  // 1) SAME values as config.js of the SOA portal (same Firebase project "tfmrc-soa").
  //    Copy the whole firebase: { ... } block from that file.
  firebase: {
    apiKey: 'AIzaSyCve0jQ9E05VJyXJ_6575hVBdZ9KwyBdYA',
    authDomain: 'tfmrc-soa.firebaseapp.com',
    projectId: 'tfmrc-soa',
    storageBucket: '',              // not used (receipts stay in Google Drive)
    messagingSenderId: '289999469103',
    appId: '1:289999469103:web:f13603180462f0157fa4da'
  },

  // 2) The Team Directory Apps Script web app link (ends with /exec) — used ONCE, on the first open,
  //    to copy the "TFMRC Profile" sheet into Firebase.
  bridgeUrl: 'https://script.google.com/macros/s/AKfycbxzxI_-vFMZJ8KPCMwNx_JiP59A7YFTPU8mza9A6MQ1kwRz8XcrAezX11HkuOcsK8Cc/exec',

  // 3) Must be EXACTLY the same as DIR_BRIDGE_KEY in Bridge.gs
  bridgeKey: 'Qm7v2XcR9tLp4WzJ8nKs1HdY6bFgE3aU'
};
