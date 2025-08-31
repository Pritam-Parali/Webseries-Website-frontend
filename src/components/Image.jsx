import React from 'react'
import Aashram from '../assets/Aashram.jpg';
import Alice from '../assets/alice.jpg';
import Breaking_bad from '../assets/breaking_bad.jpeg';
import Dark from '../assets/dark.jpg'
import Family_man from '../assets/family_man.jpeg';
import Money_heist from '../assets/Moneyheist.webp';
import Squid_game from '../assets/squid_game.png';
import Stranger_things from '../assets/stranger_things.jpg';
import Wednesday from '../assets/wednesday.jpeg';
import './Image.css';


const Image = () => {
  return (
    <>
        <div className='outerdiv'>
        <div className='innerdiv1'>
            <img src={Aashram} alt={'Aashram'} className='image'></img>
            <h3 className='text_1'>AASHRAM</h3>
            <p className='description'>Dark tale of power, faith, corruption, and exploitation</p>
            <a href="https://www.mxplayer.in/show/watch-ek-badnaam-aashram-series-online-d1924002234d9096126aaee2ff997632" className='button' target="_blank" >Watch</a>
        </div>
        <div className='innerdiv1'>
            <img src={Alice} alt={'Alice'} className='image'></img>
            <h3 className='text_1'>Alice in Bordarland</h3>
            <p className='description'>Survival game of strategy, friendship, and deadly challenges</p>
            <a href="https://www.netflix.com/in/title/80200575?source=35&fromWatch=true#lodp-trailers" className='button' target="_blank" >Watch</a>
        </div>
        <div className='innerdiv1'>
            <img src={Breaking_bad} alt={'Breaking_bad'} className='image'></img>
            <h3 className='text_1'>Breaking Bad</h3>
            <p className='description'>Chemistry teacher turns meth kingpin, battling crime, family, morality</p>
            <a href="https://www.netflix.com/in/title/70143836?source=35&fromWatch=true" className='button' target="_blank" >Watch</a>
        </div>
        <div className='innerdiv1'>
            <img src={Dark} alt={'Dark'} className='image'></img>
            <h3 className='text_1'>Dark</h3>
            <p className='description'>Time travel mystery intertwining families, secrets, fate, and apocalypse</p>
            <a href="https://www.netflix.com/in/title/80100172?source=35&fromWatch=true" className='button' target="_blank" >Watch</a>
        </div>
        <div className='innerdiv1'>
            <img src={Family_man} alt={'Family_man'} className='image'></img>
            <h3 className='text_1'>The Family Man</h3>
            <p className='description'>Spy balances national security threats with family struggles</p>
            <a href="https://www.primevideo.com/dp/amzn1.dv.gti.22bb90dc-bcd5-9f15-b502-48b198b5b199?autoplay=0&ref_=atv_cf_strg_wb" className='button' target="_blank" >Watch</a>
        </div>
        <div className='innerdiv1'>
            <img src={Money_heist} alt={'Money_heist'} className='image'></img>
            <h3 className='text_1'>Money Heist</h3>
            <p className='description'>Criminal mastermind leads daring heists with loyalty, suspense, drama</p>
            <a href="https://www.netflix.com/in/title/80192098" className='button' target="_blank" >Watch</a>
        </div>
        <div className='innerdiv1'>
            <img src={Squid_game} alt={'Squid_game'} className='image'></img>
            <h3 className='text_1'>Squid Game</h3>
            <p className='description'>Desperate participants risk lives in deadly childhood games</p>
            <a href="https://www.netflix.com/in/title/81040344?source=35&fromWatch=true" className='button' target="_blank" >Watch</a>
        </div>
        <div className='innerdiv1'>
            <img src={Stranger_things} alt={'Stranger_things'} className='image'></img>
            <h3 className='text_1'>Stranger Things</h3>
            <p className='description'>Kids uncover supernatural secrets, government conspiracies, and alternate dimensions</p>
            <a href="https://www.netflix.com/in/title/80057281?source=35&fromWatch=true" className='button' target="_blank" >Watch</a>
        </div>
        </div>
    </>
    
  )
}

export default Image
