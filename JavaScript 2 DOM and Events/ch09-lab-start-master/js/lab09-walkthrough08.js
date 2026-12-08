/* code goes here */
/* responsible for setting up event listeners on page */
function init() {
    document.getElementById("sampleForm").addEventListener("submit", checkForEmptyFields);
}

/* initialize handlers once page is ready */
window.addEventListener("load", init);

/* --- Bước 1: Kiểm tra ô trống và hiển thị thông báo bằng alert() (đã comment out ở Bước 3) --- */
/*
function checkForEmptyFields(e) {
    var cssSelector = "input[type=text], input[type=password]";
    var fields = document.querySelectorAll(cssSelector);

    // Loop thru the input elements looking for empty values
    var fieldList = [];
    for (var i = 0; i < fields.length; i++) {
        if (fields[i].value == null || fields[i].value == "") {
            // since a field is empty prevent the form submission
            e.preventDefault();
            fieldList.push(fields[i]);
        }
    }

    // now set up the error message
    var msg = "The following fields can't be empty: ";
    if (fieldList.length > 0) {
        for (var i = 0; i < fieldList.length; i++) {
            msg += fieldList[i].id + ",";
        }
        alert(msg);
    }
}
*/

/* --- Bước 3: Hiển thị thông báo lỗi trực tiếp vào thẻ div#errors thay vì dùng alert() --- */
function checkForEmptyFields(e) {
    // hide the error message element
    var errorArea = document.getElementById("errors");
    errorArea.className = "hidden";

    var cssSelector = "input[type=text], input[type=password]";
    var fields = document.querySelectorAll(cssSelector);

    // Loop thru the input elements looking for empty values
    var fieldList = [];
    for (var i = 0; i < fields.length; i++) {
        if (fields[i].value == null || fields[i].value == "") {
            // since a field is empty prevent the form submission
            e.preventDefault();
            fieldList.push(fields[i]);
        }
    }

    // now set up the error message
    var msg = "The following fields can't be empty: ";
    if (fieldList.length > 0) {
        for (var i = 0; i < fieldList.length; i++) {
            msg += fieldList[i].id + ",";
        }
        errorArea.innerHTML = "<p>" + msg + "</p>";
        errorArea.className = "visible";
    }
}
