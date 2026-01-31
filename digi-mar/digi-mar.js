document.addEventListener('DOMContentLoaded', () => {

    gsap.from(".panel-content", {
        x: -80,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
    });

    gsap.from(".matrix-card", {
        scrollTrigger: {
            trigger: ".matrix-grid",
            start: "top 85%",
            once: true
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.9
    });

    gsap.from(".step-box", {
        scrollTrigger: {
            trigger: ".lifecycle-steps",
            start: "top 85%",
            once: true
        },
        scale: 0.9,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8
    });

});
