'use client'
import React, { useEffect, useState } from 'react'
import styles from './SocialTab.module.css'
import SocialBox from './SocialBox/SocialBox'

const SocialTab = () => {
    const [dateTime, setDateTime] = useState('')
    useEffect(() => {
        setDateTime(new Date().toString().slice(0, 21))
    }, [])
    const socials = [{ alt: 'facebook', src: '/static/img/facebook.png' }, { alt: 'instagram', src: '/static/img/instagram.png' }, { alt: 'twitter', src: '/static/img/twitter.png' }, { alt: 'youtube', src: '/static/img/youtube.png' }]
    return (
        <div className={styles.tabAlignment}>
            <div className={styles.dateTime}>{dateTime}</div>
            <div className={styles.socialArrangement}>{socials.map((item, key) => (
                <SocialBox item={item} key={key} />
            ))}</div>
        </div>
    )
}

export default SocialTab