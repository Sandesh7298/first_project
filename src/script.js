// Initialize Lenis
const lenis = new Lenis();

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

const canvas = document.querySelector('canvas');
const context = canvas.getContext("2d");

const frames = {
    currentIndex: 0,
    maxIndex: 341,
}

let imagesLoaded = 0;
let images = [];

function preloadImages() {
    for (var i = 1; i <= frames.maxIndex + 1; i++) {
        const imageURL = `../images/${i.toString().padStart(3, "0")}_pic.jpeg`;

        let img = new Image();
        img.src = imageURL;

        img.onload = () => {
            imagesLoaded++;

            if (imagesLoaded === frames.maxIndex + 1) {
                loadImage(frames.currentIndex);
                startAnimation();
            }
        }

        images.push(img);
    }
}

function loadImage(index) {
    if (index >= 0 && index <= frames.maxIndex) {

        const img = images[index];

        canvas.width = 650;
        canvas.height = 650;

        const scaleX = canvas.width / img.width;
        const scaleY = canvas.height / img.height;
        const scale = Math.max(scaleX, scaleY);

        const newWidth = img.width * scale;
        const newHeight = img.height * scale;

        const offsetX = (canvas.width - newWidth) / 2;
        const offsetY = (canvas.height - newHeight) / 2;

        context.clearRect(0, 0, canvas.width, canvas.height);

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = 'high';

        context.drawImage(
            img,
            offsetX,
            offsetY,
            newWidth,
            newHeight
        );

        frames.currentIndex = index;
    }
}

function startAnimation() {

    var tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#parent",
            start: 'top top',
            scrub: 1,
        }
    })

    tl.to(frames, {
        currentIndex: frames.maxIndex,
        ease: "none",
        onUpdate: function () {
            loadImage(Math.round(frames.currentIndex));
        }
    })
}

preloadImages();

const tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#page2",
        start: "top 71%",
        end: "top 10%",
        scrub: true
    }
});

tl2.from('.hb h1', {
    stagger: 0.5,
    duration: 0.5,
    color: "#52300f",
})

gsap.from('.ima', {
    x: '50%',
    stagger: 0.3,
    duration: 1.5,
    scrollTrigger: {
        trigger: '#page2',
        scrub: true,
        start: '-10% top',
        end: 'bottom bottom',
    },
});

gsap.from('#b1-text h1 span', {
    stagger: 0.5,
    duration: 0.5,
    color: '#52300f',
    scrollTrigger: {
        trigger: '#b1-text',
        scrub: true,
        start: '-85%'
    }
});

gsap.from('.box1 h1 span', {
    stagger: 0.5,
    duration: 0.5,
    color: '#52300f',
    scrollTrigger: {
        trigger: '#b1-text',
        scrub: true,
        start: '-30%'
    }
});

gsap.from('.cardRight1', {
    rotate: '5deg',
    scrollTrigger: {
        trigger: '.scroll1',
        scrub: true,
        start: 'top 50%',
        end: 'bottom 90%',
    }
})

gsap.from('.cardRight2', {
    rotate: '5deg',
    scrollTrigger: {
        trigger: '.scroll2',
        scrub: true,
        start: 'top 50%',
        end: 'bottom 90%',
    }
});

gsap.from('.cardRight3', {
    rotate: '5deg',
    scrollTrigger: {
        trigger: '.scroll3',
        scrub: true,
        start: 'top 50%',
        end: 'bottom 90%',
    }
});