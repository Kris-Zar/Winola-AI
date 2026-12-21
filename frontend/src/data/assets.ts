import winolaLogo from '../assets/images/winola-logo.png'
import heroHeadphones from '../assets/images/hero-headphones.jpg'
import pureSoundVertical from '../assets/images/pure-sound-vertical.jpg'
import amberPerfume from '../assets/images/amber-perfume.jpg'
import creamSneaker from '../assets/images/cream-sneaker.jpg'
import skincareJar from '../assets/images/skincare-jar.jpg'
import icedCoffee from '../assets/images/iced-coffee.jpg'
import darkHeadphones from '../assets/images/dark-headphones.jpg'

export const ASSETS = {
  winolaLogo,
  heroHeadphones,
  pureSoundVertical,
  amberPerfume,
  creamSneaker,
  skincareJar,
  icedCoffee,
  darkHeadphones,
} as const

export type AssetKey = keyof typeof ASSETS
