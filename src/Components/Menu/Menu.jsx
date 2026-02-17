import React, {useEffect, useRef, useState} from 'react';
import './menu.css'

const Menu = () => {
    const [openMenu, setOpenMenu] = useState(null);
    const [isMenuHidden, setIsMenuHidden] = useState(false);
    const menuRef = useRef(null);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setOpenMenu(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;


            if (currentScrollY > 200) {
                if (currentScrollY > lastScrollY.current && currentScrollY > 250) {

                    setIsMenuHidden(true);
                } else {

                    setIsMenuHidden(false);
                }
            } else {

                setIsMenuHidden(false);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = (menuName) => {
        setOpenMenu(openMenu === menuName ? null : menuName);
    };

    return (
        <>
            <div className={`menu ${isMenuHidden ? 'menu-hidden' : ''}`} ref={menuRef}>
                <ul>
                    <li>
                        <div className="demos">
                            Demos
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                            </svg>
                        </div>
                    </li>
                    <li>
                        <div className="post" onClick={() => toggleMenu('post')}>
                            Post
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                            </svg>
                        </div>
                        {openMenu === 'post' && (
                            <ul className="submenu">
                                <li>
                                    <div className="postHeader">
                                        Post Header
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                                        </svg>
                                    </div>
                                </li>
                                <li>
                                    <div className="postLayout">
                                        Post Layout
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                                        </svg>
                                    </div>
                                </li>
                                <li>
                                    <div className="shareButtons">
                                        Share Buttons
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                                        </svg>
                                    </div>
                                </li>
                                <li>
                                    <div className="gallery">
                                        Gallery Post
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                                        </svg>
                                    </div>
                                </li>
                                <li>
                                    <div className="video">
                                        Video Post
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                                        </svg>
                                    </div>
                                </li>
                            </ul>
                        )}
                    </li>
                    <li>
                        <div className="features">
                            Features
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                            </svg>
                        </div>
                    </li>
                    <li>
                        <div className="categories">
                            Categories
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                            </svg>
                        </div>
                    </li>
                    <li>
                        <div className="shop">
                            Shop
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L5 5L9 1" stroke="black" strokeLinecap="square"/>
                            </svg>
                        </div>
                    </li>
                    <li>
                        <div className="buynow">
                            Buy Now
                        </div>
                    </li>
                </ul>
            </div>
        </>
    );
};

export default Menu;