document.addEventListener('DOMContentLoaded', () => {

    // 1. Reveal Content
    gsap.from(".reveal-content", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.5
    });

    // 2. Interactive Glass Frame Hover
    const frame = document.querySelector('.glass-frame');
    const hero = document.querySelector('.glass-hero');

    if (frame && hero) {
        hero.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 40;
            const y = (window.innerHeight / 2 - e.pageY) / 40;
            gsap.to(frame, { 
                rotationY: x + 2, // adding the base rotate
                rotationX: -y, 
                duration: 0.8 
            });
        });

        // Constant floating effect
        gsap.to(frame, {
            y: -15,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    // 3. Reveal Pillars
    gsap.from(".pillar-glass-card", {
        scrollTrigger: {
            trigger: ".pillar-glass-grid",
            start: "top 85%",
        },
        y: 80,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "expo.out"
    });

    // 4. Reveal Loop Boxes
    gsap.from(".loop-box", {
        scrollTrigger: {
            trigger: ".loop-steps-kinetic",
            start: "top 90%",
        },
        x: -50,
        opacity: 0,
        stagger: 0.3,
        duration: 0.8
    });
});