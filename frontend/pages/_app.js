// pages/_app.js

import "../styles/globals.css"; // Assicurati che il percorso sia corretto per il tuo global.css

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

export default MyApp;
