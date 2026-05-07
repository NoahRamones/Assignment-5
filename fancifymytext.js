function makeBigger() {
    alert("Hello, world!");
    document.getElementById("myText").style.fontSize = "24pt";
}

function applyStyle() {
    alert("Style changed!");
    var textarea = document.getElementById("myText");
    var isFancy  = document.getElementById("fancyShmancy").checked;

    if (isFancy) {
        textarea.style.fontWeight     = "bold";
        textarea.style.color          = "blue";
        textarea.style.textDecoration = "underline";
    } else {
        textarea.style.fontWeight     = "normal";
        textarea.style.color          = "";
        textarea.style.textDecoration = "none";
    }
}

function mooify() {
    var textarea = document.getElementById("myText");
    var text = textarea.value.toUpperCase();
    var sentences = text.split(".");

    for (var i = 0; i < sentences.length; i++) {
        var sentence = sentences[i];
        var trimmed = sentence.trimEnd();

        if (trimmed.length === 0) {
            sentences[i] = sentence;
            continue;
        }

        var words = trimmed.split(" ");
        words[words.length - 1] = words[words.length - 1] + "-MOO";
        sentences[i] = words.join(" ") + sentence.slice(trimmed.length);
    }

    textarea.value = sentences.join(".");
}
