// pages/_app.js
//
// Next.js custom App wrapper.
// This is the equivalent of CRA's src/index.js — it wraps every page and is
// the ONE place where the global CSS file is imported.
//
// In CRA:    import './App.css'  lived inside App.js
// In Next:   global CSS must be imported here (or in a layout), NOT inside
//            a page or component file.

import '../styles/globals.css';

// Component  = the active page component (e.g. pages/index.js)
// pageProps  = any props pre-fetched by getStaticProps / getServerSideProps
export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
