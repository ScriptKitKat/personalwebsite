import { create } from "zustand";

export const useExperienceStore = create((set, get) => ({
    isExperienceReady: false,
    triggerIntroAnimation: null,
    pendingAnimation: false,
    
    setIsExperienceReady: () => {
        set({ isExperienceReady: true });
        const { triggerIntroAnimation } = get();
        
        if (triggerIntroAnimation) {
            triggerIntroAnimation();
        } else {
            set({ pendingAnimation: true });
        }
    },
    
    setAnimationTrigger: (fn) => {
        set({ triggerIntroAnimation: fn });
        
        // Check if experience is ready and animation is pending
        const { isExperienceReady, pendingAnimation } = get();
        if (isExperienceReady && pendingAnimation) {
            fn();
            set({ pendingAnimation: false });
        }
    }
}));