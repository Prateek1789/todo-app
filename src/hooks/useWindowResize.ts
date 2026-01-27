import { useState, useEffect } from "react";

const MOBILE_WIDTH = 600;

const useWindowResize = () => {
    const [innerWidth, setinnerWidth] = useState<number>(window.innerWidth);
    const isMobile = innerWidth <= MOBILE_WIDTH;

    useEffect(() => {
        const handleResize = () => setinnerWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return { isMobile };
};

export default useWindowResize