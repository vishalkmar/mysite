// Adapted from ApexUI's RainBackground (MIT); see LICENSE.
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
/*
 * Performance: drops never read layout while animating. Each drop's top, height and
 * horizontal position are known numbers, the container size is cached (updated only by
 * ResizeObserver), and the fall distance comes from GSAP's own `y` value. The original
 * version called getBoundingClientRect twice per drop per frame (~3,800 forced layouts
 * a second with 32 drops), which froze low-end phones.
 */
function createRainEffectWithCollision(container, size, dropCount = 0, dropColor, collisionColor, dropGradient, collisionGradient) {
    if (!container) return;
    for (let i = 0; i < dropCount; i++) {
        const drop = document.createElement('div');
        drop.className = 'rain-drop';
        drop.style.position = 'absolute';
        drop.style.width = '2px';
        drop.style.borderRadius = '1px';
        drop.style.zIndex = 1;
        drop.style.willChange = 'transform';
        container.appendChild(drop);
        placeDrop(drop, dropColor, collisionColor, dropGradient, true);
        animateRainDropWithCollision(drop, container, size, collisionColor, dropGradient, collisionGradient, dropColor, Math.random() * 2);
    }
}

function placeDrop(drop, dropColor, collisionColor, dropGradient, first = false) {
    drop._leftPct = Math.random() * 98;
    drop._height = Math.random() * 32 + 16;
    if (first) drop._top = Math.random() * -100 - 20;
    drop.style.left = drop._leftPct + '%';
    drop.style.top = drop._top + 'px';
    drop.style.height = drop._height + 'px';
    drop.style.opacity = Math.random() * 0.3 + 0.3;
    drop.style.background = dropGradient ? dropGradient : `linear-gradient(to bottom, ${dropColor} 60%, ${collisionColor} 100%)`;
}

function animateRainDropWithCollision(drop, container, size, collisionColor, dropGradient, collisionGradient, dropColor, delay = 0) {
    const duration = Math.random() * 1.2 + 0.8;
    const getProperty = gsap.getProperty(drop);
    gsap.fromTo(drop, {
        y: 0,
    }, {
        y: size.height - drop._top + 40,
        delay,
        duration,
        ease: 'power1.in',
        onUpdate: function () {
            if (drop._collided) return;
            // Same test as before (drop bottom reaches the container bottom - 8px), from numbers only.
            if (drop._top + getProperty('y') + drop._height >= size.height - 8) {
                drop._collided = true;
                drop.style.background = collisionGradient ? collisionGradient : collisionColor;
                const relX = (drop._leftPct / 100) * size.width + 1;
                createRainCollisionExplosion(relX, size.height - 8, container, collisionColor, collisionGradient);
            }
        },
        onStart: function () {
            drop._collided = false;
            drop.style.background = dropGradient ? dropGradient : `linear-gradient(to bottom, ${dropColor} 60%, ${collisionColor} 100%)`;
        },
        onComplete: () => {
            placeDrop(drop, dropColor, collisionColor, dropGradient);
            gsap.set(drop, { y: 0, opacity: drop.style.opacity });
            animateRainDropWithCollision(drop, container, size, collisionColor, dropGradient, collisionGradient, dropColor);
        }
    });
}

function createRainCollisionExplosion(x, y, container, collisionColor = '#e0e7ff', collisionGradient) {
    const explosion = document.createElement("div");
    explosion.className = 'rain-collision';
    Object.assign(explosion.style, {
        position: 'absolute', zIndex: 2, width: '8px', height: '8px', pointerEvents: 'none',
    });
    explosion.style.left = `${x}px`;
    explosion.style.top = `${y}px`;
    explosion.style.transform = "translate(-50%, 0)";
    const blurBar = document.createElement("div");
    blurBar.style.position = "absolute";
    blurBar.style.left = "-0.7rem";
    blurBar.style.top = "0";
    blurBar.style.width = "1.4rem";
    blurBar.style.height = "0.18rem";
    blurBar.style.borderRadius = "1rem";
    blurBar.style.background = collisionGradient ? collisionGradient : `${collisionColor}`;
    blurBar.style.filter = "blur(2px)";
    explosion.appendChild(blurBar);
    for (let i = 0; i < 6; i++) {
        const span = document.createElement("span");
        span.style.position = "absolute";
        span.style.height = "0.18rem";
        span.style.width = "0.18rem";
        span.style.borderRadius = "50%";
        span.style.background = collisionGradient ? collisionGradient : `${collisionColor}`;
        explosion.appendChild(span);
        const dx = Math.floor(Math.random() * 16 - 8);
        const dy = Math.floor(Math.random() * -10 - 2);
        gsap.fromTo(span, { x: 0, y: 0 }, {
            x: dx,
            y: dy,
            opacity: 0,
            duration: Math.random() * 0.5 + 0.2,
            ease: "power2.out",
            onComplete: () => { span.remove(); }
        });
    }
    gsap.fromTo(blurBar, { opacity: 0 }, { opacity: 1, duration: 0.12, yoyo: true, repeat: 1, onComplete: () => blurBar.remove() });
    gsap.to(explosion, { opacity: 0, delay: 0.5, duration: 0.2, onComplete: () => explosion.remove() });
    container.appendChild(explosion);
}

const RainBackground = ({ dropCount = 32, dropColor = '#fff', collisionColor = '#e0e7ff', dropGradient, collisionGradient }) => {
    const rainRef = useRef(null);
    useEffect(() => {
        const container = rainRef.current;
        if (!container) return;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        // Cached container size: read once per resize, never inside the animation.
        const size = { width: container.clientWidth, height: container.clientHeight };
        const clearRain = () => {
            // Stop recursive drop animations as well as any in-flight splashes.
            gsap.killTweensOf(container.querySelectorAll('*'));
            container.replaceChildren();
        };
        const refreshRain = () => {
            clearRain();
            if (!reducedMotion.matches && !document.hidden && size.height > 0) {
                createRainEffectWithCollision(container, size, dropCount, dropColor, collisionColor, dropGradient, collisionGradient);
            }
        };
        let builtWidth = size.width;
        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            size.height = height;
            size.width = width;
            // Height-only changes (mobile address bar) keep the running drops; they pick up the
            // new height on their next fall. Rebuild only when the width really changes.
            if (Math.abs(width - builtWidth) > 40 || !container.firstChild) { builtWidth = width; refreshRain(); }
        });
        observer.observe(container);
        reducedMotion.addEventListener('change', refreshRain);
        document.addEventListener('visibilitychange', refreshRain);
        refreshRain();
        return () => {
            observer.disconnect();
            reducedMotion.removeEventListener('change', refreshRain);
            document.removeEventListener('visibilitychange', refreshRain);
            clearRain();
        };
    }, [dropCount, dropColor, collisionColor, dropGradient, collisionGradient]);
    return (
        <div ref={rainRef} className="rain-background" aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }} />
    );
};

export default RainBackground;
