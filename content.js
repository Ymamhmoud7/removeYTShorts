function main() {

    let params = new URLSearchParams(document.location.search);

    let videoID = params.get('v')
    let searchQuery = params.get('search_query')

    const observer = new MutationObserver((records, observer) => {
        let shorts = document.querySelector('ytm-shorts-lockup-view-model-v2')        
        if (shorts && !videoID && !searchQuery) {
            shorts.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement.remove()
        }
        

        let shortsBtn = document.querySelectorAll('yt-formatted-string')
        for (let i = 0; i < shortsBtn.length; i++) {
            let shortBtn = shortsBtn[i]
            if (shortBtn.innerHTML == 'Shorts') {
                shortBtn.parentElement.parentElement.parentElement.remove();
            }
        }
            
    })

    observer.observe(document, {subtree: true, childList: true})
}

main()