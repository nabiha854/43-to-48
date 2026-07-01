// =======================
// Q1 Alert on Link Click
// =======================

function showAlert() {
    alert("You clicked the link!");
}

// =======================
// Q2 Mobile Image Click
// =======================

function buyPhone(phoneName) {
    alert("Thanks for purchasing a " + phoneName + " phone.");
}

// =======================
// Q3 Delete Student Row
// =======================

function deleteRow(button) {
    var row = button.parentNode.parentNode;
    row.remove();
}

// =======================
// Q4 Image Mouseover / Mouseout
// =======================

function changePic() {
    document.getElementById("changeImage").src = "images/pic2.jpg";
}

function backPic() {
    document.getElementById("changeImage").src = "images/pic1.jpg";
}

// =======================
// Q5 Counter
// =======================

var count = 0;

function increase() {
    count++;
    document.getElementById("count").innerHTML = count;
}

function decrease() {

    if (count > 0) {
        count--;
    }

    document.getElementById("count").innerHTML = count;
}