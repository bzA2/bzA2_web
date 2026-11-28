import { change_theme } from "./theme.js"
import { loading_ani } from "./loading_ani.js"

gsap.registerPlugin(SplitText)
gsap.registerPlugin(ScrollToPlugin)

const get_theme = () => document.documentElement.getAttribute("theme") === "light"

const on_change_theme = () => {
    change_theme()
    $((get_theme() ? "#bgv_dark" : "#bgv_light")).hide()
    $((get_theme() ? "#bgv_light" : "#bgv_dark")).show()
}

const typed = new Typed('.names_typed', {
    stringsElement: '.types_names',
    typeSpeed: 120,
    loop: true,
    cursorChar: ''
})

const init_zzgreet = () => {
    let zz_split = SplitText.create(".zz_greet", { type: "chars" })

    const zz_ani = gsap.from(zz_split.chars, {
        duration: 1,
        rotationX: 360,
        stagger: 0.05
    })

    zz_ani.repeat(-1).play()
}

$(document).ready(async () => {
    $("#home").show()
    $((get_theme() ? "#bgv_dark" : "#bgv_light")).hide()
    await loading_ani.play()
    $("#loading").hide()
    init_zzgreet()
})

$("#themebtn").click(on_change_theme)