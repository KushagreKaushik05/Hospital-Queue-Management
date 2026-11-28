import { useEffect, useState } from "react";

export function useCurrentTime(interval = 30000) {

    const [currentTime, setCurrentTime] = useState(
        Date.now()
    );

    useEffect(() => {

        const timer = setInterval(() => {

            setCurrentTime(Date.now());

        }, interval);

        return () => clearInterval(timer);

    }, [interval]);

    return currentTime;
}