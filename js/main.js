// 課程卡片
document.addEventListener("DOMContentLoaded", () => {
    const list = document.querySelector(".class-list");
    const prevBtn = document.querySelector(".class-arrow--prev");
    const nextBtn = document.querySelector(".class-arrow--next");
    //商品卡片滑動
    const goodslist = document.querySelector(".goods-card");
    const goodsprevBtn = document.querySelector(".goodsarrowPrev");
    const goodsnextBtn = document.querySelector(".goodsarrowNext");


    if (!list || !prevBtn || !nextBtn) return;

    // 計算每次點擊要滑動的距離（1 張卡片寬度 + 1 個間距）
    const getStep = () => {
        const card = list.querySelector(".class-card");
        const gap = parseFloat(getComputedStyle(list).gap) || 0;
        return card ? card.offsetWidth + gap : 300;
    };

    // 更新箭頭狀態（在最左邊時禁用左箭頭，滑到最右邊時禁用右箭頭）
    const updateArrows = () => {
        const maxScroll = list.scrollWidth - list.clientWidth;
        // 如果卡片總寬度沒超過容器（例如只有 3 張以內），直接隱藏箭頭
        if (maxScroll <= 2) {
            prevBtn.style.display = "none";
            nextBtn.style.display = "none";
            return;
        }
        prevBtn.style.display = "";
        nextBtn.style.display = "";
        prevBtn.disabled = list.scrollLeft <= 2;
        nextBtn.disabled = list.scrollLeft >= maxScroll - 2;
    };

    prevBtn.addEventListener("click", () => {
        list.scrollBy({ left: -getStep(), behavior: "smooth" });
    });

    nextBtn.addEventListener("click", () => {
        list.scrollBy({ left: getStep(), behavior: "smooth" });
    });

    // 監聽滑動與視窗縮放，即時更新箭頭狀態
    list.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows(); // 網頁剛載入時先執行一次檢查

    //商品卡片
    if (goodslist && goodsprevBtn && goodsnextBtn) {

        // NEW 新增：計算每次移動一張商品的距離
        const getGoodsStep = () => {
            const items = goodslist.querySelectorAll(".goods-item");

            if (items.length < 2) {
                return items[0]?.offsetWidth || 300;
            }

            // 取得商品寬度 + 商品間距
            return items[1].getBoundingClientRect().left -
                items[0].getBoundingClientRect().left;
        };

        // NEW 新增：更新商品箭頭狀態
        const updateGoodsArrows = () => {
            const maxScroll = goodslist.scrollWidth - goodslist.clientWidth;

            if (maxScroll <= 2) {
                goodsprevBtn.style.display = "none";
                goodsnextBtn.style.display = "none";
                return;
            }

            goodsprevBtn.style.display = "";
            goodsnextBtn.style.display = "";

            goodsprevBtn.disabled = goodslist.scrollLeft <= 2;
            goodsnextBtn.disabled = goodslist.scrollLeft >= maxScroll - 2;
        };

        // NEW 新增：上一張商品
        goodsprevBtn.addEventListener("click", () => {
            goodslist.scrollBy({
                left: -getGoodsStep(),
                behavior: "smooth"
            });
        });

        // NEW 新增：下一張商品
        goodsnextBtn.addEventListener("click", () => {
            goodslist.scrollBy({
                left: getGoodsStep(),
                behavior: "smooth"
            });
        });

        // NEW 新增：監聽商品滑動
        goodslist.addEventListener("scroll", updateGoodsArrows, {
            passive: true
        });

        window.addEventListener("resize", updateGoodsArrows);

        updateGoodsArrows();
    }
});

//漢堡選單
const hamburger = document.querySelector(".hamburger");
const navbarMenu = document.querySelector(".navbarMenu");
hamburger.addEventListener("click", () => {
    navbarMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
});

const navbar = document.querySelector(".navbar");
function updateMenuPosition() {
    const navbarBottom = navbar.getBoundingClientRect().bottom;
    navbarMenu.style.top = `${navbarBottom}px`;
}
updateMenuPosition();
window.addEventListener("resize", updateMenuPosition);

//top
const gotop = document.querySelector(".gotop");

gotop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});