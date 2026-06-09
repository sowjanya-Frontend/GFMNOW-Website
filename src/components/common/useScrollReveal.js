import { useEffect } from "react";

function useScrollReveal() {
    useEffect(() => {
        const reveals = document.querySelectorAll(".reveal");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -50px 0px",
            }
        );

        reveals.forEach((item) => observer.observe(item));

        return () => observer.disconnect();
    }, []);
}

export default useScrollReveal;