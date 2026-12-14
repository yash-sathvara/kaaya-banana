import packetDarkBrown from '../assets/images/packet-dark-brown.png'
import packetOrange from '../assets/images/packet-orange.png'
import packetRed from '../assets/images/packet-red.png'
import packetYellow from '../assets/images/packet-yellow.png'

export type PackWeight = '150 g' | '400 g'

export interface Product {
  id: string
  name: string
  description: string
  image: string
  prices: Record<PackWeight, number>
}

export const PACK_WEIGHTS: PackWeight[] = ['150 g', '400 g']

export const FREE_SHIPPING_THRESHOLD = 499

export const PRODUCTS: Product[] = [
  {
    id: 'classic-salted',
    name: 'Classic Salted',
    description:
      'Thin Nendran rounds, fried in coconut oil, dusted with sea salt. The one everyone agrees on.',
    image: packetYellow,
    prices: {
      '150 g': 129,
      '400 g': 299,
    },
  },
  {
    id: 'malabar-pepper',
    name: 'Malabar Pepper',
    description:
      'Cracked black pepper from the Wayanad hills. Warm, sharp and very hard to stop eating.',
    image: packetDarkBrown,
    prices: {
      '150 g': 149,
      '400 g': 349,
    },
  },
  {
    id: 'sharkara-varatti',
    name: 'Sharkara Varatti',
    description:
      'Thick-cut chips tossed in molten jaggery, dry ginger and cardamom. The Onam sadya classic.',
    image: packetOrange,
    prices: {
      '150 g': 169,
      '400 g': 389,
    },
  },
  {
    id: 'kanthari-chilli',
    name: 'Kanthari Chilli',
    description:
      "Tiny bird's-eye kanthari chillies and a squeeze of lime. Small chilli, big trouble.",
    image: packetRed,
    prices: {
      '150 g': 149,
      '400 g': 349,
    },
  },
]
