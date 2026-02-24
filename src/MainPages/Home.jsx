import React from 'react'
import { Hero } from '../Pages/hero'
import { SwiperApp } from '../Pages/whoweare'
import { ShowcastApp } from '../Pages/ourshowcast'
import { LocationApp } from '../Pages/location'
import { AboutApp } from '../Pages/About'
import { PropertyApps } from '../Pages/Porpertys'
import { WorkApp } from '../Pages/workit'
import { Testiminal } from '../Pages/testimonials'
import { BlogsApp } from '../Pages/blog'

const Home = () => {
    return (
    <>
        <Hero/>
        <SwiperApp/>
        <ShowcastApp/>
        <LocationApp/>
        <AboutApp/>
        <PropertyApps/>
        <WorkApp/>
        <Testiminal/>
        <BlogsApp/>
    </>
    )
}

export default Home