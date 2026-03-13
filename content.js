function skipIfNeeded(video) {
    if (video.dataset.skipFirst19Applied === "true") return;
    video.dataset.skipFirst10Applied = "true";

    const trySkip = () => {
        if (video.currentTime < 10) {
            video.currentTime = 10;
        }
    };

    if (video.readyState >= 1) {
        trySkip();
    } else {
        video.addEventListener("loadedmetadata", trySkip, { once: true });
    }
}

function scanForVideos() {
    document.querySelectorAll("video").forEach(skipIfNeeded);
}

scanForVideos();

const observer = new MutationObserver(scanForVideos);
observer.observe(document.documentElement, {
    childList: true,
    subtree: true
});
