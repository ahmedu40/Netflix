import React from 'react'
import Header from '../Components/browse/Header'
import Banner from '../Components/browse/Banner'
import Row from '../Components/browse/Row'
import requests from '../request'
import MOvieModal from '../Components/MOvieModal'

const Browse = () => {
  return (
    <div className='relative h-screen lg:h-[140vh] bg-[linear-gradient(to_bottom,rgba(20,20,20,0)_0%,rgba(20,20,20,.15)_15%,rgba(20,20,20,.35)_29%,rgba(20,20,20,.58)_44%,#141414_68%,#141414_100%)]'>
      <Header/>

      <main className='relative pl-4 lg:pl-10 space-y-24'>
        <Banner />
        < Row title={"Trending Now"} url={requests.fetchTrending}/>
        < Row title={"Action Movies"} url={requests.fetchActionMovies}/>
        < Row title={"Top Rated"} url={requests.fetchTopRated}/>
        < Row title={"Romance Movies"} url={requests.fetchRomanceMovies}/>
        < Row title={"Horor Movies"} url={requests.fetchHorrorMovies}/>
        < Row title={"Documentaries"} url={requests.fetchDocumantaries}/>
        < Row title={"Comedy Movies"} url={requests.fetchComedyMovies}/>

        <MOvieModal />
      </main>
    </div>
  )
}

export default Browse
