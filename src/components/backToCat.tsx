import Link from 'next/link'
import React from 'react'

export default function BackToCat() {
  return (
    <Link href="/category" className='text-blue-600 hover:text-blue-800 mb-4 font-semibold'> {`<-`} Back </Link>
  )
}
