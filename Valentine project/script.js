const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionContainer = document.getElementById('question-container');
const galleryContainer = document.getElementById('gallery-container');
const letterContainer = document.getElementById('letter-container');
const heartContainer = document.querySelector('.heart-container');

// Floating hearts
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.animationDuration = 3 + Math.random() * 3 + 's';
  heartContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 500);

// Typing effect
const letterText = `Dear Ophelia Ho rivals,

I just want to say how much you mean to me. You make every day brighter, and I hope we can create many more memories together. Happy Valentine's Day! 💌

I know I'm not that romantic but I will try my best.`;
    let index = 0;
function typeLetter() {
  if (index < letterText.length) {
    letterContainer.innerHTML += letterText[index] === "\n" ? "<br>" : letterText[index];
    index++;
    setTimeout(typeLetter, 50);
  }
}

// Button actions
yesBtn.addEventListener('click', () => {
  questionContainer.classList.add('hidden');
  galleryContainer.classList.remove('hidden');

  setTimeout(() => {
    letterContainer.classList.remove('hidden');
    typeLetter();
  }, 10000); // wait for gallery flip
});

noBtn.addEventListener('click', () => {
  questionContainer.innerHTML = "<h1>Oh no 😢 maybe next time!</h1>";
});