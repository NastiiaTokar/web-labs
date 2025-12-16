import React from 'react';

const Footer = () => {
    return (
        <footer className="footer" style={{ background: '#2c3543', color: 'white', padding: '20px', marginTop: '40px', textAlign: 'center' }}>
            <div className="footer-content">
                <h3>Контакти</h3>
                <p>Місто: Львів</p>
                <p>
                    Instagram: <a href="#" style={{ color: '#63b3ed', textDecoration: 'none' }}>@gem_collection_lviv</a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
