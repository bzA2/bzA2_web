import { change_theme } from "./theme.js"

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

$(document).ready(async () => {
    $("#loading").hide()
    $("#home").show()
    $((get_theme() ? "#bgv_dark" : "#bgv_light")).hide()
})

$("#themebtn").click(on_change_theme)