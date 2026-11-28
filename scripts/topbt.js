$("#topbt").click(async () => {
    await gsap.to(window, { duration: 0.8, scrollTo: 0, ease: "expo.out" })
})

const debounce = (fn, delay) => {
    let timer = null

    const _debounce = () => {
        if (timer) clearTimeout(timer)
        timer = setTimeout(() => {
            fn()
        }, delay)
    }

    return _debounce
}

const top_trigger = () => {
    const show = window.scrollY > window.innerHeight
    if (show) {
        $("#topbt").fadeIn(200)
    } else {
        $("#topbt").fadeOut(200)
    }
}

$(document).on("scroll", () => {
    top_trigger()
})