
const {setGlobalOptions} = require("firebase-functions");
const {onRequest} = require("firebase-functions/https");
const logger = require("firebase-functions/logger");

// 🌐 Set global options for cost control
setGlobalOptions({maxInstances: 10});

// Example function using onRequest and logger
exports.helloWorld = onRequest((req, res) => {
  logger.info("Hello World function called!", {structuredData: true});
  res.send("Hello from Firebase!");
});
