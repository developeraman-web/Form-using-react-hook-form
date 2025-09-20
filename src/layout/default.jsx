import React from 'react';
import Header from '../Menu/Header'

export default function DefaultLayout({children}) {
  return (
    <div>
      <Header/>
      <main>{children}</main>
      
    </div>
  )
}

