import React, { useState, useCallback } from "react";
import { THEME_COLORS } from "@/lib/theme-constants";

interface TransitionLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    transitionColor?: string;
    transitionDuration?: number;
}

/**
 * TransitionLink component provides smooth page transitions
 * with customizable color and duration
 */
const TransitionLink: React.FC<TransitionLinkProps> = ({ 
    href, 
    children, 
    className, 
    transitionColor = THEME_COLORS.primary,
    transitionDuration = 1000
}) => {
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        setIsTransitioning(true);
        
        setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
                window.location.href = href;
            }, transitionDuration);
        }, transitionDuration);
    }, [href, transitionDuration]);

    return (
        <>
            <a 
                href={href} 
                onClick={handleClick} 
                className={className}
                aria-label={`Navigate to ${href}`}
            >
                {children}
            </a>
            {isTransitioning && (
                <div 
                    className={`fixed inset-0 z-50 transition-all duration-1000 ease-in-out ${
                        isExiting ? 'transition-slide-out' : 'transition-slide-in'
                    }`} 
                    style={{ 
                        backgroundColor: transitionColor,
                        transitionDuration: `${transitionDuration}ms`
                    }}
                    aria-hidden="true"
                />
            )}
        </>
    );
};

export default TransitionLink;