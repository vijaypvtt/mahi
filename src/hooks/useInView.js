import { useCallback } from 'react';

export default function useInView(options = {}) {
  const { threshold = 0.2, once = true } = options;

  const ref = useCallback(
    (node) => {
      if (!node) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            node.classList.add('visible');
            if (once) observer.unobserve(node);
          }
        },
        { threshold }
      );
      observer.observe(node);
    },
    [threshold, once]
  );

  return ref;
}
