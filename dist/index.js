function lazyLoadVideos(embeds) {
    embeds.forEach(item => {
        setFacade(item);
        setPlayerClickListener(item);
    });
}

function setFacade(item) {
    setPlaceholder(item);

    item.innerHTML = `<button class="ylh-play-button"><svg data-no-lazy="1" height="100%" version="1.1" viewBox="0 0 68 48" width="100%"><path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="currentColor"></path><path d="M 45,24 27,14 27,34" fill="#fff"></path></svg></button>`;

    item.parentNode.classList.add('ylh-youtube-embed-wrapper');
    item.classList.add('ylh-facade');
}

function getPlaceholder(item, quality = 'hqdefault') {
    let videoId = youtubeParser(item.dataset.src);
    if(!videoId) return null;

    let placeholder = item.dataset.placeholder;

    if(placeholder !== undefined) {
        return placeholder;
    } else {
        return 'https://img.youtube.com/vi/' + videoId + '/sddefault.jpg';
    }
}

function setPlaceholder(item) {

    const imageSrc = getPlaceholder(item);
    const img = document.createElement('img');

    img.src = imageSrc;
    img.addEventListener('load', function() {
        item.appendChild(img);
    });
}

function setPlayerClickListener(item) {
    const controller = new AbortController();
    item._clickController = controller;

    item.addEventListener('click', initializeVideo, { signal: controller.signal });
}

function initializeVideo(e) {
    const item = e.currentTarget;

    let src = item.dataset.src;
    let title = item.dataset.title;
    let formattedSrc = getVideoId(src);

    var iframe = document.createElement('iframe');

    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('allow', 'autoplay');
    iframe.setAttribute('title', title);

    iframe.setAttribute('src', formattedSrc);

    item.innerHTML = '';
    item.classList.remove('ylh-facade');
    item.appendChild(iframe);

    if (iframe.src.includes('?')) {
        iframe.src = iframe.src + '&autoplay=1';
    } else {
        iframe.src = iframe.src + '?autoplay=1';
    }
}

function getVideoId(url) {
    if(/^https:\/\/www\.youtube\.com\/embed\//.test(url)) {
        return url;
    }

    const id = youtubeParser(url);
    if(id) {
        return `https://www.youtube.com/embed/${id}?rel=0&showinfo=0`;
    }
}

function youtubeParser(url = '') {

    const videoId = String(url).match(/^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]{11}).*/);

    return videoId ? videoId[1] : null;
}

module.exports = lazyLoadVideos;
