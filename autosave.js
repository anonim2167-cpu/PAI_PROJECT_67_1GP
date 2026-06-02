(function () {

    const KEY = "ostatniaStrona";
    const defaultPage = "index.html";
    const SESSION_KEY = "sessionStarted";

    const currentPage = window.location.href.split("/").pop() || defaultPage;

    let saved = localStorage.getItem(KEY);

    if (!saved) {
        localStorage.setItem(KEY, defaultPage);
        saved = defaultPage;
    }

    const sessionStarted = sessionStorage.getItem(SESSION_KEY);

    if (!sessionStarted) {

        sessionStorage.setItem(SESSION_KEY, "1");

        if (currentPage !== saved) {
            window.location.href = saved;
            return;
        }
    }
    localStorage.setItem(KEY, currentPage);
})();