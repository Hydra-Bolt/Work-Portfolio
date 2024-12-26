import React, { useState } from "react";

interface TransitionLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    transitionColor?: string; // New prop for transitioning color
}

const TransitionLink: React.FC<TransitionLinkProps> = ({ href, children, className, transitionColor = "#50C444" }) => {
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        setIsTransitioning(true);
        setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
                window.location.href = href;
            }, 1000); // Adjust the timeout to match the transition duration
        }, 1000); // Adjust the timeout to match the transition duration
    };

    return (
        <>
            <a href={href} onClick={handleClick} className={className}>
                {children}
            </a>
            {isTransitioning && (
                <div className={`fixed inset-0 transition-opacity duration-1000 ${isExiting ? 'transition-slide-out' : 'transition-slide-in'}`} style={{ backgroundColor: transitionColor }}></div>
            )}
        </>
    );
};

export default TransitionLink;