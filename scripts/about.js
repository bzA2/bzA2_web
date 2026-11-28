import { loading_ani } from "./loading_ani.js"

gsap.registerPlugin(ScrollToPlugin) 

let nc_tl = gsap.timeline()
nc_tl
    .to("#txt_bz", { duration: 1, rotationY: 360, x: -110, ease: "expo.out", delay: 1 })
    .to("#txt_A2", { duration: 1, rotationX: 360, x: 80, ease: "expo.out", delay: 0.3 })
    .to("#txt_bz", { duration: 1, scaleX: 1.7, x: -23, ease: "expo.out" })
    .to("#txt_A2", { duration: 1, x: -5, y: 60, scaleY: 3, ease: "expo.out" })
    .to("#txt_bz", { duration: 1, scaleX: 1, x: 0, ease: "expo.out" })
    .to("#txt_A2", { duration: 1, x: 0, y: 0, scaleY: 1, ease: "expo.out" })

$(document).ready(async () => {
    $("#intro_area").show()
    await loading_ani.play()
    $("#loading").hide()
    nc_tl.repeat(-1).play()
})