import { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const animateOnScroll = (
  element: RefObject<HTMLElement>,
  animation: {
    duration?: number;
    delay?: number;
    from?: Record<string, any>;
    to: Record<string, any>;
  }
) => {
  if (!element.current) return;

  gsap.fromTo(
    element.current,
    {
      opacity: 0,
      y: 50,
      ...animation.from,
    },
    {
      opacity: 1,
      y: 0,
      duration: animation.duration || 0.8,
      delay: animation.delay || 0,
      scrollTrigger: {
        trigger: element.current,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
      ...animation.to,
    }
  );
};

export const createRevealAnimation = (element: RefObject<HTMLElement>) => {
  if (!element.current) return;

  gsap.fromTo(
    element.current,
    { opacity: 0, y: 100 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: element.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
    }
  );
};

export const createParallaxEffect = (element: RefObject<HTMLElement>, speed: number = 0.5) => {
  if (!element.current) return;

  gsap.to(element.current, {
    y: window.innerHeight * speed,
    scrollTrigger: {
      trigger: element.current,
      start: 'top center',
      scrub: 1,
    },
  });
};

export const createGlitchAnimation = (element: RefObject<HTMLElement>) => {
  if (!element.current) return;

  const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });

  tl.to(element.current, {
    duration: 0.05,
    x: -5,
    textShadow: '5px 0 0 red, -5px 0 0 cyan',
  })
    .to(element.current, {
      duration: 0.05,
      x: 5,
      textShadow: '-5px 0 0 red, 5px 0 0 cyan',
    })
    .to(element.current, {
      duration: 0.05,
      x: 0,
      textShadow: 'none',
    });
};

export const createCounterAnimation = (
  element: RefObject<HTMLElement>,
  start: number,
  end: number,
  duration: number = 2
) => {
  if (!element.current) return;

  const obj = { value: start };

  gsap.to(obj, {
    value: end,
    duration,
    ease: 'power1.inOut',
    onUpdate: () => {
      if (element.current) {
        element.current.textContent = Math.floor(obj.value).toString();
      }
    },
    scrollTrigger: {
      trigger: element.current,
      start: 'top 80%',
      once: true,
    },
  });
};

export const staggerAnimateChildren = (
  parent: RefObject<HTMLElement>,
  staggerDelay: number = 0.1
) => {
  if (!parent.current) return;

  const children = parent.current.children;

  gsap.fromTo(
    children,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: staggerDelay,
      scrollTrigger: {
        trigger: parent.current,
        start: 'top 75%',
      },
    }
  );
};
