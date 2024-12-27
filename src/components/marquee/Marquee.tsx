import React from 'react';
import styles from './style.module.css';

const Marquee = ({ text }: { text: string }) => {
    return (
        <div className={styles.marquee}>
            <div className={styles['marquee-content']}>
                <p> {text}</p>
            </div>
        </div>
    );
};

export default Marquee;
