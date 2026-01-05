const image = document.getElementById("calendarImage");
const button = document.getElementById("toggleButton");

let isLight = false;

button.addEventListener("click", () => {
  if (!isLight) {
    image.src = "images/calendar_light.png";
    button.textContent = "元に戻す";
  } else {
    image.src = "images/calendar_normal.png";
    button.textContent = "星座を光らせる";
  }

  isLight = !isLight;
});
