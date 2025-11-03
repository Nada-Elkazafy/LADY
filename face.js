// تأكد من أن الكود يعمل بعد تحميل الصفحة
document.addEventListener("DOMContentLoaded", function () {
    // احصل على كل الأيقونات
    const icons = document.querySelectorAll(".icon");

    // أضف حدث النقر على كل أيقونة
    icons.forEach(function (icon) {
        icon.addEventListener("click", function () {
            const productName = icon.querySelector("p").textContent.trim();
            window.alert("You clicked on: " + productName);
        });
    });
});