/* put your event code here */
/* --- Bước 2: Dùng phương thức tắt .click() (đã comment out ở Bước 3) --- */
/*
$(".panel").click(function() {
    $("#message").html("You clicked in the panel");
});
*/

/* --- Bước 3: Dùng phương thức tổng quát .on() (đã comment out ở Bước 4) --- */
/*
$(".panel").on("click", function() {
    $("#message").html("You clicked in the panel");
});
*/

/* --- Bước 4: Bọc trong hàm document ready $(function() {...}) (đã comment out ở Bước 5) --- */
/*
$(function () {
    $(".panel").on("click", function() {
        $("#message").html("You clicked in the panel");
    });
});
*/

/* --- Bước 5: Nối chuỗi nhiều sự kiện (chaining) và hủy sự kiện bằng .off() --- */
$(function () {
    // chaining handlers
    $(".panel")
        .on("mousemove", function (e) {
            $("#message").html("x=" + e.pageX + " y=" + e.pageY);
        })
        .on("mouseleave", function (e) {
            $("#message").html("goodbye!");
        })
        .on("click", function () {
            $("#message").html("stopped move reporting");
            $(".panel").off("mousemove");
        });
});