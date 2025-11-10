import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import "./Grid.css";

export default function Grid() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, Flip);

    // --- Simulate SplitText behavior manually ---
    const titleEl = document.querySelector(".title h1");
    if (titleEl) {
      const text = titleEl.textContent;
      titleEl.innerHTML = text
        .split("")
        .map((char) =>
          char === " " ? `<span class="char">&nbsp;</span>` : `<span class="char">${char}</span>`
        )
        .join("");

      const chars = titleEl.querySelectorAll(".char");
      gsap.from(chars, {
        y: 50,
        opacity: 0,
        rotation: gsap.utils.random(-20, 20, 1),
        duration: 0.5,
        ease: "back",
        stagger: 0.05,
      });
    }

    // --- Gallery Flip animation setup ---
    const galleryItem = document.querySelectorAll(".gallery div");
    galleryItem.forEach((el) => el.classList.add("flip"));

    const state = Flip.getState([".gallery div", ".gallery div .img"], {
      props: "borderRadius",
    });

    galleryItem.forEach((el) => el.classList.remove("flip"));

    Flip.to(state, {
      scale: true,
      simple: true,
      scrollTrigger: {
        trigger: "section:nth-child(2)",
        start: "center center",
        end: "+=300%",
        scrub: true,
        pin: true,
        markers: true,
      },
    });
  }, []);

  return (
    <>
      <section className="header-container">
        <div className="title">
          <h1>
            Gallery <span>Zoom</span> effect
          </h1>
          <p>using GSAP Flip plug-in</p>
        </div>
      </section>

      <section className="gallery-container">
        <div className="gallery">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div>
            <div className="img"></div>
          </div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </section>

      <section>
        <div className="title">
          <h1>
            <span>End</span>
          </h1>
        </div>
      </section>
    </>
  );
}
