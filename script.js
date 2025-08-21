// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Helper: add/remove pressed background on mouse down/up
    const addPressedEffects = (btn) => {
      if (!btn) return;
      btn.addEventListener('mousedown', () => btn.classList.add('pressed'));
      const clear = () => btn.classList.remove('pressed');
      btn.addEventListener('mouseup', clear);
      btn.addEventListener('mouseleave', clear);
    };
  
    // ===== Heart =====
    const heartBtn = document.querySelector('.icon-heart')?.closest('.icon-btn');
    if (heartBtn) {
      addPressedEffects(heartBtn);
      heartBtn.addEventListener('click', function () {
        const heartIcon = this.querySelector('.icon-heart');
        if (!heartIcon) return;
  
        // Reset then replay animation
        heartIcon.style.animation = 'none';
        void heartIcon.offsetWidth; // force reflow
        heartIcon.style.animation = 'heart-pulse 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  
        // Clean inline style after it finishes
        setTimeout(() => (heartIcon.style.animation = ''), 800);
      });
    }
  
    // ===== Star =====
    const starBtn = document.querySelector('.icon-star')?.closest('.icon-btn');
    if (starBtn) {
      addPressedEffects(starBtn);
      starBtn.addEventListener('click', function () {
        const starIcon = this.querySelector('.icon-star');
        if (!starIcon) return;
  
        // Reset then replay animation
        starIcon.style.animation = 'none';
        void starIcon.offsetWidth; // force reflow
        starIcon.style.animation = 'star-spin 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  
        // Clean inline style after it finishes
        setTimeout(() => (starIcon.style.animation = ''), 1200);
      });
    }
  
         // ===== Plus Button (toggle + ↔ X) =====
     const plusBtn = document.querySelector('.plus-btn');
     if (plusBtn) {
       addPressedEffects(plusBtn);
       plusBtn.addEventListener('click', function () {
         const plusIcon = this.querySelector('.icon-plus');
         if (!plusIcon) return;
   
         // Toggle between + and X states
         const isRotated = this.classList.contains('is-checked');
         
         if (!isRotated) {
           // Rotate to X
           this.classList.add('is-checked');
           plusIcon.style.animation = 'plus-to-x 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards';
         } else {
           // Rotate back to +
           this.classList.remove('is-checked');
           plusIcon.style.animation = 'plus-to-plus 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards';
         }
   
         // Clean inline style after animation completes
         setTimeout(() => {
           plusIcon.style.animation = '';
         }, 400);
       });
     }
  
    // ===== Chat Bubble (bounce sequence) =====
    const chatBubbleBtn = document.querySelector('.chat-bubble-btn');
    if (chatBubbleBtn) {
      addPressedEffects(chatBubbleBtn);
  
      chatBubbleBtn.addEventListener('click', function () {
        const bubbles = this.querySelectorAll(
          '.chat-bubble-1, .chat-bubble-2, .chat-bubble-3'
        );
        if (!bubbles.length) return;
  
        // 1) Kill any inline animation so we can replay
        bubbles.forEach((b) => (b.style.animation = 'none'));
  
        // 2) Force reflow on EACH bubble (important—do not do it on the SVG)
        bubbles.forEach((b) => void b.offsetWidth);
  
        // 3) Clear the inline override so CSS can apply keyframes
        bubbles.forEach((b) => (b.style.animation = ''));
  
        // 4) Add the class that your CSS listens to
        this.classList.add('is-checked');
  
        // 5) Remove class after animations end so next click replays cleanly
        //    We listen once, capturing on children with `true`.
        const onEnd = (e) => {
          // Only react to our bubble animations ending
          if (!e.target.matches('.chat-bubble-1, .chat-bubble-2, .chat-bubble-3')) return;
          chatBubbleBtn.classList.remove('is-checked');
          chatBubbleBtn.removeEventListener('animationend', onEnd, true);
        };
        chatBubbleBtn.addEventListener('animationend', onEnd, true);
  
        // Fallback cleanup in case animationend doesn't fire for some reason
        setTimeout(() => chatBubbleBtn.classList.remove('is-checked'), 1000);
      });
    }
  });
  