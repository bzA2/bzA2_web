let nc_tl = gsap.timeline()
nc_tl.to("#txt_bz", { duration: 1, rotationY: 360, x: -130, ease: "expo.out", delay: 1 })
     .to("#txt_A2", { duration: 1, rotationX: 360, x: 100, ease: "expo.out", delay: 0.5 })
     .to("#txt_bz", { duration: 1, scaleX: "1.7", x: -23, ease: "expo.out" })
      .to("#txt_A2", { duration: 1, x: -5, y: 80, scaleY: 3, ease: "expo.out" })

$(document).ready(async () => {
    $("#loading").hide()
    $("#intro_area").show()
    nc_tl.repeat(-1).yoyo(true).play()
})