import "./style.css";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

function Split(p, options = {}) {
  return new SplitText(p, {
    type: "lines",
    mask: "lines",
    linesClass: "line",
    ...options,
  });
}

function StartProgress(p, time, onLoad = () => {}) {
  setTimeout(() => {
    p.innerHTML = "20%"; // After first .75s tween
  }, 750+500);

  setTimeout(() => {
    p.innerHTML = "45%"; // After +1s (1.75s total)
  }, 1750+500);

  setTimeout(() => {
    p.innerHTML = "70%"; // After +.75s (2.5s total)
  }, 2500+500);

  setTimeout(() => {
    p.innerHTML = "100%"; // After +.75s (3.25s total)
  }, 3250+500);
}

window.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(SplitText);

  const paras = gsap.utils.toArray(".loader .texts p");
  const progress = document.querySelector(".loader .progress");
  const paralines = [];

  paras.forEach((para) => {
    const s = Split(para);
    paralines.push(s.lines);
  });

  const TimeLine = gsap.timeline({
    onComplete(){
      const TL = gsap.timeline()
      gsap.to('.loader-box',{scale:2.5,duration:1})
      TL.to('.loader',{
        clipPath:'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
        duration:1.3,
        ease:'power3.inOut'
      },'<')
      TL.fromTo('.hero-section',{y:'40vh'},{y:0,duration:1.3,ease:'power1.inOut'},'<')
      TL.fromTo('nav',{opacity:0},{opacity:1})
      TL.fromTo('.hero-content',{opacity:0},{opacity:1})
    }
  });

  TimeLine.to(paralines, {
    delay: 0.5,
    stagger: 0.04,
    y: 0,
  });
  TimeLine.to(progress, {
    duration: 0.2,
    opacity: 1,
  });

  // Total Time Taken Into Animation At This Line : .2 + .5 = .7

  // This animation should  take 4 second
  TimeLine.to(".loader-box", {
    duration: 0.75,
    scale: 0.2,
    ease: "power4.out",
  });
  TimeLine.to(".loader-box", {
    duration: 1,
    scale: 0.4,
    ease: "power2.out",
  });
  TimeLine.to(".loader-box", {
    duration: 0.75,
    scale: 0.6,
    ease: "power3",
  });
  TimeLine.to(".loader-box", {
    duration: 0.75,
    scale: 0.7,
    ease: "power1.out",
  });


  // Time Taken For Scalling Animation At This Line : .2 + .5 + .75 = 1.45 Roughly 1.5

  StartProgress(progress, 4, () => {
    alert("Progress Completed");
  });
});
