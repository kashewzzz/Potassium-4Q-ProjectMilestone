window.onload = function () {

    var user = sessionStorage.getItem("username");

    if (!sessionStorage.getItem(user + "_level1Done")) {
        alert("Finish Level 1 first!");
        window.location.href = "page2.html";
    }

    var word1 = "GRAVITY";
    var word2 = "NEURON";
    var word3 = "ALGEBRA";
    var score = 0;

    var word1Found = false;
    var word2Found = false;
    var word3Found = false;

    var wordGrid = document.getElementById("grid1");

    wordGrid.innerHTML += "G R A V I T Y X Q P L <br>";
    wordGrid.innerHTML += "Q W E R T Y U I O P A <br>";
    wordGrid.innerHTML += "N E U R O N X K L M Z <br>";
    wordGrid.innerHTML += "A S D F G H J K L Q W <br>";
    wordGrid.innerHTML += "A R B E G L A X Y Z T <br>";
    wordGrid.innerHTML += "Z X C V B N M A S D F <br>";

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
            sessionStorage.setItem(user + "_level2Done", "true");

            document.getElementById("output").innerHTML =
                "CONGRATS!<br><br>" +
                "<button onclick=\"location.href='page4.html'\">Go to Level 3</button>";
        }
    };
};