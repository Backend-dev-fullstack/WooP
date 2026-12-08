'use client';
import { useEffect, useRef } from 'react';

interface InfiniteScrollTriggerProps {
    onIntersect: () => void;
    disabled: boolean;
}
export const InfiniteScrollTrigger = ({
    onIntersect,
    disabled,
}: InfiniteScrollTriggerProps) => {
    const sentinelRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const sentinel = sentinelRef.current;

        if (!sentinel || disabled) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    onIntersect();
                }
            },
            {
                root: null,
                rootMargin: '0px 0px 300px 0px',
                threshold: 0,
            }
        );

        observer.observe(sentinel);

        return () => observer.disconnect();
    }, [onIntersect, disabled]);
    return <div ref={sentinelRef} className="h-1 w-full"></div>;
};
