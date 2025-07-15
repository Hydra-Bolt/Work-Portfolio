import React, { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { THEME_COLORS } from "@/lib/theme-constants";

interface TransitionLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    transitionColor?: string;
    transitionDuration?: number;
    effect?: 'shutter' | 'blinds' | 'slide' | 'fade';
    prefetch?: boolean;
}

/**
 * TransitionLink component provides smooth page transitions
 * with customizable color, duration, and effects using Next.js client-side navigation
 */
const TransitionLink: React.FC<TransitionLinkProps> = ({ 
    href, 
    children, 
    className, 
    transitionColor = THEME_COLORS.primary,
    transitionDuration = 800,
    effect = 'shutter',
    prefetch = true
}) => {
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [animationPhase, setAnimationPhase] = useState<'entering' | 'exiting'>('entering');
    const router = useRouter();

    // Prefetch the route on component mount for instant navigation
    useEffect(() => {
        if (prefetch) {
            router.prefetch(href);
        }
    }, [href, router, prefetch]);

    const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        
        // Start transition immediately
        setIsTransitioning(true);
        setAnimationPhase('entering');
        
        // Navigate after the transition animation covers the screen
        setTimeout(() => {
            router.push(href);
            setAnimationPhase('exiting');
            
            // Remove transition overlay after navigation
            setTimeout(() => {
                setIsTransitioning(false);
            }, transitionDuration / 2);
        }, transitionDuration / 2);
    }, [href, router, transitionDuration]);

    const getTransitionStyles = () => {
        const baseStyles = {
            backgroundColor: transitionColor,
            transitionDuration: `${transitionDuration / 2}ms`,
            transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        };

        switch (effect) {
            case 'shutter':
                return {
                    ...baseStyles,
                    clipPath: animationPhase === 'entering' 
                        ? (isTransitioning ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' : 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)')
                        : 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)',
                    transitionTimingFunction: animationPhase === 'entering' 
                        ? 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' 
                        : 'cubic-bezier(0.55, 0.06, 0.68, 0.19)',
                };
            case 'blinds':
                return {
                    ...baseStyles,
                    clipPath: animationPhase === 'entering'
                        ? (isTransitioning ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)')
                        : 'inset(0 0 0 100%)',
                };
            case 'slide':
                return {
                    ...baseStyles,
                    transform: animationPhase === 'entering'
                        ? (isTransitioning ? 'translateY(0%)' : 'translateY(-100%)')
                        : 'translateY(-100%)',
                };
            case 'fade':
                return {
                    ...baseStyles,
                    opacity: animationPhase === 'entering'
                        ? (isTransitioning ? 1 : 0)
                        : 0,
                };
            default:
                return baseStyles;
        }
    };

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
                <>
                    {/* Main transition overlay */}
                    <div 
                        className="fixed inset-0 z-50 transition-all ease-in-out"
                        style={getTransitionStyles()}
                        aria-hidden="true"
                    />
                    {/* Subtle backdrop blur for magic effect */}
                    {effect === 'shutter' && (
                        <div 
                            className="fixed inset-0 z-49 backdrop-blur-sm transition-opacity duration-300"
                            style={{
                                opacity: animationPhase === 'entering' ? 0.3 : 0,
                                transitionDelay: '100ms'
                            }}
                            aria-hidden="true"
                        />
                    )}
                </>
            )}
        </>
    );
};

export default TransitionLink;