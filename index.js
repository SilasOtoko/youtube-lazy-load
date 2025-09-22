export function lazyLoadVideos(embeds) {
    embeds.forEach(item => {
        var attr = item.getAttribute('data-embed');

        item.setAttribute('data-embed', getVideoId(attr));

        setPlayerClickListener(item);

        setPlaceholder(item);
    });

    initButtons();
}

export function initButtons() {
    let buttons = document.querySelectorAll('.video-popup-trigger');

    buttons.forEach(button => {

        let videoId = getVideoId(button.dataset.video);
        let target = button.dataset.target;
        let targetModal = document.querySelector(target + ' .video-wrapper');

        button.addEventListener('click', () => {
            addVideoToModal(videoId, targetModal);
        });
    });
}

export function getVideoId(url) {

    return youtube_parser(url);
}

export function youtube_parser(url) {
    var regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    var match = url.match(regExp);
    if (match && match[2].length == 11) {
        return match[2];
    } else {
        //error
    }
}

export function setPlaceholder(video) {

    var placeholder = video.dataset.placeholder;

    if(placeholder !== "") {
        var source = placeholder;
    } else {
        var source = 'https://img.youtube.com/vi/' + video.dataset.embed + '/sddefault.jpg';
    }

    const img = document.createElement('img');
    img.src = source;
    img.addEventListener('load', function() {
        video.appendChild(img);
    });
}

export function setPlayerClickListener(video) {

    video.addEventListener('click', function() {

        let videoId = video.dataset.embed;

        setUpVideo(videoId, null, video);
        video.classList.remove('facade');
    });
}

export function addVideoToModal(videoId, target) {

    setUpVideo(videoId, target);
}

export function setUpVideo(videoId, target, container) {

    var iframe = document.createElement('iframe');

    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('allow', 'autoplay');

    iframe.setAttribute(
    'src',
    'https://www.youtube.com/embed/' +
        videoId +
        '?rel=0&showinfo=0&autoplay=1'
    );

    if(target) {
        target.innerHTML = '';
        target.appendChild(iframe);

        pauseOnExit(target, iframe);
    } else {
        container.innerHTML = '';
        container.appendChild(iframe);
    }
}

export function pauseOnExit(element, videoPlayer) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                videoPlayer.setAttribute('src', '');
            }
        });
    });

    // Start observing the element
    observer.observe(element);
}
