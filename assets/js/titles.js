// Fills every element marked data-title="key" from data.js, so titles are edited in one place.
// The key is looked up in TITLE_DATA first, then in the page titles of PAGE_DATA. "\n" becomes a line break.
(function () {
    function lines(element, text) {
        element.textContent = "";
        text.split("\n").forEach(function (line, index) {
            if (index > 0) {
                element.appendChild(document.createElement("br"));
            }
            element.appendChild(document.createTextNode(line));
        });
    }

    document.querySelectorAll("[data-title]").forEach(function (group) {
        var key = group.getAttribute("data-title");
        var title = TITLE_DATA[key] || (PAGE_DATA[key] && PAGE_DATA[key].title);
        if (!title) {
            return;
        }

        ["english", "hindi", "gujrati"].forEach(function (language) {
            var span = group.querySelector("." + language);
            if (span) {
                lines(span, title[language] || title.english);
            }
        });
    });

    val(sessionStorage.getItem("lang") || "English");
})();
