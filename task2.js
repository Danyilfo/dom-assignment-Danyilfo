// Простилізуйте елементи, як показано на зображенні task2.png.
// - Фон заголовка має бути "lightgreen".
// - Шрифт першого параграфа — жирний (font-weight: 700).
// - Колір другого параграфа — "red".
// - Третій параграф має бути підкреслений (underline).
// - Четвертий параграф має бути курсивним (italic).
// - Список має бути без маркерів і відображатися в одну лінію за допомогою flex.
// - На сторінці є елемент <span>, який потрібно приховати, встановивши властивість display: none.

const title = document.getElementById("title");
if (title) {
  title.style.backgroundColor = "lightgreen";
}

const myDiv = document.getElementById("myDiv");
if (myDiv) {
  const paragraphs = myDiv.getElementsByTagName("p");

  const firstPar = paragraphs[0];
  const secondPar = paragraphs[1];
  const thirdPar = paragraphs[2];
  const fourthPar = paragraphs[3];

  if (firstPar) {
    firstPar.style.fontWeight = "700";
  }

  if (secondPar) {
    secondPar.style.color = "red";
  }

  if (thirdPar) {
    thirdPar.style.textDecoration = "underline";
  }

  if (fourthPar) {
    fourthPar.style.fontStyle = "italic";
  }
}

const myList = document.getElementById("myList");
if (myList) {
  myList.style.display = "flex";
  myList.style.listStyle = "none";
}

const span = document.getElementsByTagName("span")[0];
if (span) {
  span.style.display = "none";
}

