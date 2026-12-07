import '../styles/global.css'

import Header from '../components/Header'; // You need to create this component
import Footer from '../components/Footer'; // You need to create this component

export default function App({ Component, pageProps }) {

    return(
        <>
            <Header/>
            <Component {...pageProps} />
            <Footer/>
        </>
    )
  }