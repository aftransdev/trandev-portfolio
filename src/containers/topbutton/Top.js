import React, {useEffect, useRef} from "react";
import "./Top.scss";

export default function Top() {
  const topButtonRef = useRef(null);

  function TopEvent() {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
  }

  // When the user scrolls down 20px from the top of the document, show the button
  function scrollFunction() {
    if (topButtonRef.current) {
      if (
        document.body.scrollTop > 20 ||
        document.documentElement.scrollTop > 20
      ) {
        topButtonRef.current.style.visibility = "visible";
      } else {
        topButtonRef.current.style.visibility = "hidden";
      }
    }
  }

  useEffect(() => {
    // Set up scroll event listener
    window.addEventListener("scroll", scrollFunction);

    // Initial check
    scrollFunction();

    // Cleanup function
    return () => {
      window.removeEventListener("scroll", scrollFunction);
    };
  }, []);

  // When the user clicks on the button, scroll to the top of the document
  return (
    <button
      ref={topButtonRef}
      onClick={TopEvent}
      id="topButton"
      title="Go to top"
      style={{visibility: "hidden"}}
    >
      <i className="fas fa-hand-point-up" aria-hidden="true"></i>
    </button>
  );
}
