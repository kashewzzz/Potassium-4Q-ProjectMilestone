window.onload = function () {

    var user = sessionStorage.getItem("username");

    if (!sessionStorage.getItem(user + "_level2Done")) {
        alert("Finish Level 2 first!");
        window.location.href = "page3.html";
    }

    var word1 = "PHYSICS";
    var word2 = "BIOLOGY";
    var word3 = "CHEMISTRY";
    var score = 0;

    var word1Found = false;
    var word2Found = false;
    var word3Found = false;

    var wordGrid = document.getElementById("grid2");

    wordGrid.innerHTML += "S C I S Y H P X Q W E R T <br>";
    wordGrid.innerHTML += "Y R T S I M E H C X Z Q W <br>";
    wordGrid.innerHTML += "Y G O L O I B X N M A S D <br>";
    wordGrid.innerHTML += "Q W E R T Y U I O P L K J <br>";
    wordGrid.innerHTML += "Z X C V B N M A S D F G H <br>";
    wordGrid.innerHTML += "M N B V C X Z L P O I U Y <br>";
    wordGrid.innerHTML += "A S D F G H J K L Q W E R <br>";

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
            document.getElementById("output").innerHTML =
                "YOU FINISHED ALL LEVELS!";
        }
    };
};