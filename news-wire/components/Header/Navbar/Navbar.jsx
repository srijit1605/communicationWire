'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.css'
import { Button } from 'react-bootstrap'

const Navbar = () => {
  const [isSearch, setIsSearch] = useState(false)
  const [searchItem, setSearchItem] = useState('')
  const navItems = ['home', 'popular', 'trending', 'technology', 'travel', 'sports', 'business', 'world', 'politics', 'entertainment']

  return (
    <div className={styles.navbar}>
      <div className={styles.navList}>
        {navItems.map((item) => (
          <div className={styles.navitem} key={item}>
            <Link className={styles.navItemText} href={item === 'home' ? '/' : `/${item}`}>
              {item}
            </Link>
          </div>
        ))}
      </div>
      <div className={styles.searchIcon}>
        <img onClick={() => setIsSearch(!isSearch)} src='/static/img/search.png' height={16} alt='search' />
      </div>
      {isSearch ? (
        <div className={styles.searchBox}>
          <input
            className={styles.inputAlignment}
            type='text'
            value={searchItem}
            placeholder='Search...'
            onChange={(e) => setSearchItem(e.target.value)}
          />
          <Button onClick={() => setIsSearch(false)}>Close</Button>
        </div>
      ) : null}
    </div>
  )
}

export default Navbar