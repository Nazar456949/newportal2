
const darkMode = document.querySelector("#darkMode");
const lightMode = document.querySelector("#lightMode");
const body = document.querySelector("body");
darkMode.addEventListener("click", darkTheme);
lightMode.addEventListener("click", lightTheme);
function lightTheme() {
  body.classList.toggle("lightMode");
  body.classList.remove("darkMode");
}
function darkTheme() {
  body.classList.toggle("darkMode");
  body.classList.remove("lightMode");
}
const element1 = document.querySelector("#yes");
const element2 = document.querySelector("#no");

element1.addEventListener("click", acceptCookies);

function acceptCookies() {
  document.cookie = "acceptCookies=yes; max-age=" + 30*24*60*60 +"; path/"
  document.getElementById("overlay").style.display = "none";
} 

element2.addEventListener("click", checkCookies);

function checkCookies() {
  alert("Ви відмінили")
  window.location.href = "https://www.google.com";
}

if (document.cookie.indexOf("acceptCookies=yes") !== -1) {
    document.getElementById("overlay").style.display = "none";
  } else {
    // checkCookies();
}

const upBotton = document.querySelector("#up-button");
window.addEventListener("scroll", function(){
  if (window.pageYOffset>200) {
    upBotton.classList.add("shown");
  } else {
    upBotton.classList.remove("shown");
  }
})

upBotton.addEventListener("click", function(){
  window.scrollTo(0, 0)
});

const like = document.querySelector('.heart');
const likeNumber = document.querySelector('.likes-number');
like.addEventListener('click', function () {
    like.classList.toggle('added');
    if (like.classList.contains('added')) {
        likeNumber.textContent = parseInt(likeNumber.textContent) + 1;
    } else {
        likeNumber.textContent = parseInt(likeNumber.textContent) - 1;
    }
});

const form = document.querySelector('.comment-form');
const button = document.querySelector('.send');
const commentList = document.querySelector('.comment-list');
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const text = event.target; 
  if (text.commentField.value === "") {
    alert("Ви не можете залишити пустий коментар!");
    return;
  } 
  const list = document.createElement('li');
  list.textContent = text.commentField.value;
  list.classList.add('user-comment');
  commentList.appendChild(list);
  text.commentField.value = "";
  text.reset();
});

const shareBtn = document.querySelector(".like__button2");

shareBtn.addEventListener('click', async () => {
  try {
    await navigator.share({
      url: window.location.href 
    });
  } catch (err) {
    console.log('Помилка або скасування:', err);
  }
});