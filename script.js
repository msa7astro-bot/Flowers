const glassOverlay = document.getElementById('welcomeGlass');
const bgMusic = document.getElementById('bgMusic');

glassOverlay.addEventListener('click', () => {
  // 1. تشغيل الموسيقى
  bgMusic.play();
  
  // 2. إخفاء تأثير الزجاج والأيقونة بسلاسة
  glassOverlay.style.opacity = '0';
  glassOverlay.style.backdropFilter = 'blur(0px)';
  
  // 3. إزالة الشاشة وتفعيل نمو الزهور والقلوب بعد انتهاء التلاشي (بعد ثانية)
  setTimeout(() => {
    glassOverlay.style.display = 'none';
    // هذا السطر هو الذي يطلق الرسوم المتحركة
    document.body.classList.remove("container"); 
  }, 1000);
});