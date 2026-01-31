const initBlueprintPage = () => {
    // 1. Initial Reveal
    gsap.from(".giant-h", {
        opacity: 0,
        y: 100,
        duration: 1.5,
        ease: "expo.out"
    });

    // 2. Parallax Mockup
    gsap.to(".featured-mockup", {
        scrollTrigger: {
            trigger: ".blueprint-hero",
            scrub: 1
        },
        y: -50,
        rotate: 2
    });

    // 3. Stagger Pillar Entrance
    gsap.from(".pillar-card", {
        scrollTrigger: {
            trigger: ".pillar-grid",
            start: "top 85%",
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out"
    });
};

window.addEventListener('load', initBlueprintPage);

gsap.from(".path-item", {
    scrollTrigger: {
        trigger: ".path-steps",
        start: "top 85%",
    },
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    ease: "power3.out"
});

const initServiceHero = () => {
    const mockup = document.querySelector('.featured-mockup');
    const hero = document.querySelector('.blueprint-hero');

    hero.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        
        gsap.to(mockup, {
            rotationY: xAxis - 15, // Maintain the base -15deg tilt
            rotationX: yAxis + 5,
            duration: 1,
            ease: "power2.out"
        });
    });

    hero.addEventListener('mouseleave', () => {
        gsap.to(mockup, {
            rotationY: -15,
            rotationX: 5,
            duration: 1.5,
            ease: "elastic.out(1, 0.3)"
        });
    });

    // Reveal text
    gsap.from(".reveal-content > *", {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power4.out"
    });
};

window.addEventListener('load', initServiceHero);