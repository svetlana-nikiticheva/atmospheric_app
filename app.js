// Данные для каждой вкладки
const screensData = {
  resources: {
    title: "Ресурсы",
    subtitle: "Ваши внутренние опоры, источники энергии и теплые ритуалы",
    glow: "0.45"
  },
  today: {
    title: "Сегодня",
    subtitle: "Спокойный фокус дня на фоне вечернего индиго",
    glow: "1"
  },
  map: {
    title: "Карта",
    subtitle: "Мягкие вершины, маяки и шаги в комфортном темпе",
    glow: "0.55"
  }
};

// Находим все кнопки навигации и элементы экрана
const buttons = document.querySelectorAll("[data-tab]");
const content = document.getElementById("screenContent");
const title = document.getElementById("screenTitle");
const subtitle = document.getElementById("screenSubtitle");
const atmosphere = document.getElementById("atmosphere");

// Вешаем обработчик клика на каждую кнопку
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.tab;
    const item = screensData[key];
    if (!item) return;

    // Переключаем подсветку активной кнопки
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Плавно скрываем текущий текст
    content.style.opacity = "0";
    content.style.transform = "translateY(6px)";

    // Меняем текст, яркость нижнего зарева и плавно возвращаем блок
    setTimeout(() => {
      title.textContent = item.title;
      subtitle.textContent = item.subtitle;
      if (atmosphere) {
        atmosphere.style.opacity = item.glow;
      }

      content.style.opacity = "1";
      content.style.transform = "translateY(0)";
    }, 150);
  });
});
