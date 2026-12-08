$(function() {
    /* --- Bước 3: Gửi yêu cầu GET và duyệt mảng bằng vòng lặp for (đã comment out ở Bước 4) --- */
    /*
    $("#consume").click(function() {
        var url = "http://www.randyconnolly.com/funwebdev/services/travel/cities.php";
        $.get(url, function (data, status) {
            var list = "";
            // Loop through JSON data and add each city to list
            for (var i = 0; i < data.length; i++) {
                list += data[i].name + "<br>";
            }
            $("#results").html(list);
        });
    });
    */

    /* --- Bước 4: Bổ sung kiểm tra điều kiện status == "success" (đã comment out ở Bước 5) --- */
    /*
    $("#consume").click(function() {
        var url = "http://www.randyconnolly.com/funwebdev/services/travel/cities.php";
        $.get(url, function (data, status) {
            if (status == "success") {
                var list = "";
                for (var i = 0; i < data.length; i++) {
                    list += data[i].name + "<br>";
                }
                $("#results").html(list);
            }
        });
    });
    */

    /* --- Bước 5: Duyệt dữ liệu JSON bằng phương thức $.each() và xuất ra danh sách <ul> --- */
    $("#consume").click(function() {
        var url = "http://www.randyconnolly.com/funwebdev/services/travel/cities.php";
        $("#results").html("<ul></ul>");
        $.get(url, function (data, status) {
            if (status == "success") {
                $.each(data, function(index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            }
        });
    });
});