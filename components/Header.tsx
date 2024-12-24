'use client'

import React, { useState } from 'react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const downloadResume = () => {
        const link = document.createElement('a');
        link.href = '/path/to/resume.pdf'; 
        link.download = 'Muneeb_Ahmed_Resume.pdf';
        link.click();
    };

    return (
        <header className="flex justify-between mt-2 mb-5 md:mt-10 ">
            <div className="text-3xl">
                Muneeb Ahmed
            </div>
            <div className="flex items-center md:hidden">
                <button onClick={toggleMenu} className="px-3 py-2 border-none rounded cursor-pointer">
                    ☰
                </button>
            </div>
            <div className={`flex-col md:flex md:flex-row  items-center ${isOpen ? 'flex' : 'hidden'} md:flex`}>
                <a href="#work" className="mr-5">Work</a>
                <a href="#about" className="mr-5">About</a>
                <button onClick={downloadResume} className="mr-5 border-none rounded cursor-pointer">Resume</button>
            </div>
        </header>
    );
};

export default Header;
