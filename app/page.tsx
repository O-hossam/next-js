import Image from 'next/image'

import HeroSection from './HeroSection'
import HeaderSection from './HeaderSection'
import Products from './Products'
import Serices from './Services'
import ListProduct from './ListProduct'
import Social from './Social'
import Footer from './Footer'

const HomePage = () => {
  return ( 
    
    <>

    <HeaderSection/>
      
    <main >

    <HeroSection/>

    <Products/>

    <Serices/>

    <ListProduct/>

    <Social/>

      
    </main>
    <footer>

    <Footer/>

    </footer>
   

   </>
  )
}

export default HomePage 


