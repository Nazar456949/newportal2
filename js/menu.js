let iconet = document.querySelector(".menuIcon"); 
let lister = document.querySelector(".list-menu");
let nav = document.querySelector("nav");
let header = document.querySelector("header");
let btner = document.querySelector(".menuButton");

header.style.alignItems = "center";
btner.addEventListener("click", addMenu);

function addMenu() {
    if (lister.classList.contains("burger")) {
        lister.classList.remove("burger");
        iconet.src = "img/menu.png";
        nav.style.height = "auto";
        header.style.alignItems = "center";
        btner.classList.remove("rotate");
} else {
        lister.classList.add("burger");
        iconet.src = "img/menu2.png";
        nav.style.height = "100vh";
        header.style.alignItems = "flex-start";
        btner.classList.add("rotate");
    }
};

const repost = document.querySelector(".comment_button2");
repost.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Мій сайт',
          text: 'Подивись цей цікавий сайт!',
          url: window.location.href
        });
        console.log('Поділено успішно');
      } catch (err) {
        console.error('Помилка при спробі поділитися:', err);
      }
    } else {
      alert('На жаль, ваш браузер не підтримує функцію поділитися.');
    }
  });