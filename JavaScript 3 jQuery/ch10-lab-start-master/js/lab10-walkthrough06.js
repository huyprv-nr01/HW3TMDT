/* put your animation code here */
$(function() {
    // Bước 2: Hiệu ứng hiện dần (fadeIn) trong 1000ms
    $("#btnFadeIn").click(function() {
        $("figure").fadeIn(1000);
    });

    // Bước 3: Hiệu ứng mờ dần (fadeOut) trong 1000ms
    $("#btnFadeOut").click(function() {
        $("figure").fadeOut(1000);
    });

    // Bước 4: Chuyển đổi trạng thái ẩn/hiện mờ dần (fadeToggle) trong 500ms
    $("#btnFade").click(function() {
        $("figure").fadeToggle(500);
    });

    // Bước 5: Các hiệu ứng trượt dọc (slideDown, slideUp, slideToggle)
    $("#btnSlideDown").click(function() {
        $("figure").slideDown("slow");
    });

    $("#btnSlideUp").click(function() {
        $("figure").slideUp("slow");
    });

    $("#btnSlide").click(function() {
        $("figure").slideToggle(2000);
    });
});
