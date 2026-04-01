function saveUsername() {
    var user = document.getElementById("username").value.trim();

    if (/^[a-zA-Z0-9_]+$/.test(user)) {
        sessionStorage.setItem("username", user);
        document.getElementById("greet").innerHTML = "Welcome, " + user + "!";
    } else {
      document.getElementById("greet").innerHTML = "Invalid username!";
    }
}

window.onload = function () {

    var user = sessionStorage.getItem("username");

    if (user && document.getElementById("greet")) {
        document.getElementById("greet").innerHTML = "Welcome back, " + user + "!";
    }

    var wordGrid = document.getElementById("grid");

    if (wordGrid) {

        var word1 = "ATOM";
        var word2 = "SCIENCE";
        var word3 = "PISAY";
        var score = 0;

        var word1Found = false;
        var word2Found = false;
        var word3Found = false;

        wordGrid.innerHTML += "A T O M X Y Z S C Q L <br>";
        wordGrid.innerHTML += "O B C S C I E N C E K <br>";
        wordGrid.innerHTML += "U W C G T Z K L P X C <br>";
        wordGrid.innerHTML += "Q R S T U V P I S A Y <br>";
        wordGrid.innerHTML += "I N F R S T U V A E P <br>";
        wordGrid.innerHTML += "B R T S Q E A H O V E <br>";

        document.getElementById("output").innerText =
            "Game Started!! 0/3 words found.\nPlayer: " + user;

        window.checkWord = function () {

            var inputOfUser = document.getElementById("userWord").value.trim().toUpperCase();

            function update(message) {
                document.getElementById("output").innerHTML =
                    message + " " + score + "/3 words found";
            }

            if (inputOfUser === word1) {
                if (word1Found) update("Word already found!");
                else {
                    word1Found = true;
                    score++;
                    update("Correct!");
                }

            } else if (inputOfUser === word2) {
                if (word2Found) update("Word already found!");
                else {
                    word2Found = true;
                    score++;
                    update("Correct!");
                }

            } else if (inputOfUser === word3) {
                if (word3Found) update("Word already found!");
                else {
                    word3Found = true;
                    score++;
                    update("Correct!");
                }

            } else {
                update("Wrong :c");
            }

            document.getElementById("userWord").value = "";

            if (score == 3) {
                sessionStorage.setItem(user + "_level1Done", "true");

                document.getElementById("output").innerHTML =
                    "CONGRATS!<br><br>" +
                    "<button onclick=\"location.href='page3.html'\">Go to Level 2</button>";
            }
        };
    }
};