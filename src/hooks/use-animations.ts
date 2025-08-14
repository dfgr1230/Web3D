import { useState, useCallback } from "react";

interface AnimationState {
  isAnimating: boolean;
  currentAnimation: string | null;
}

interface UseAnimationsReturn {
  animationState: AnimationState;
  startAnimation: (animationName: string, duration?: number) => void;
  stopAnimation: () => void;
  isAnimating: boolean;
}

export const useAnimations = (): UseAnimationsReturn => {
  const [animationState, setAnimationState] = useState<AnimationState>({
    isAnimating: false,
    currentAnimation: null,
  });

  const startAnimation = useCallback(
    (animationName: string, duration = 1000) => {
      setAnimationState({
        isAnimating: true,
        currentAnimation: animationName,
      });

      // Auto-stop animation after duration
      setTimeout(() => {
        setAnimationState({
          isAnimating: false,
          currentAnimation: null,
        });
      }, duration);
    },
    []
  );

  const stopAnimation = useCallback(() => {
    setAnimationState({
      isAnimating: false,
      currentAnimation: null,
    });
  }, []);

  return {
    animationState,
    startAnimation,
    stopAnimation,
    isAnimating: animationState.isAnimating,
  };
};

// Hook para animaciones de entrada
export const useEntranceAnimation = (delay = 0) => {
  const [hasEntered, setHasEntered] = useState(false);

  const triggerEntrance = useCallback(() => {
    setTimeout(() => {
      setHasEntered(true);
    }, delay);
  }, [delay]);

  return {
    hasEntered,
    triggerEntrance,
  };
};

// Hook para animaciones de lista
export const useListAnimation = (itemCount: number) => {
  const [visibleItems, setVisibleItems] = useState(0);

  const animateItems = useCallback(
    (delay = 100) => {
      setVisibleItems(0);

      const interval = setInterval(() => {
        setVisibleItems(prev => {
          if (prev >= itemCount) {
            clearInterval(interval);
            return itemCount;
          }
          return prev + 1;
        });
      }, delay);

      return () => clearInterval(interval);
    },
    [itemCount]
  );

  const resetAnimation = useCallback(() => {
    setVisibleItems(0);
  }, []);

  return {
    visibleItems,
    animateItems,
    resetAnimation,
    isComplete: visibleItems >= itemCount,
  };
};
