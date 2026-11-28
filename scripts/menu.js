let ani_tl1 = gsap.timeline()
ani_tl1
    .fromTo(
        "#menu_bg", 
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "expo.out" }
    )
    .from(
        "#menu_list", 
        { width: "0%", duration: 0.7, ease: "expo.out" }
    )

let ani_tl2 = gsap.timeline()
ani_tl2
    .fromTo(
        "#menu_list", 
        { width: "40%" },
        { width: "0%", duration: 0.7, ease: "expo.out" }
    )
    .fromTo(
        "#menu_bg", 
        { opacity: 1 },
        { opacity: 0, duration: 0.3, ease: "expo.out" }
    )

const toggle_menu = async () => {
    if (gsap.isTweening("#menu_bg") || gsap.isTweening("#menu_list")) return

    if ($("#menu_bg").css("display") === "none") {
        $("#menu_bg").show()
        $("#menu_list").show()
        $("#menubt").removeClass("icon").addClass("onmenu_btn")
        await ani_tl1.seek(0).play()
    } else {
        await ani_tl2.seek(0).play()
        $("#menu_list").hide()
        $("#menu_bg").hide()
        $("#menubt").removeClass("onmenu_btn").addClass("icon")
    }
}

$("#menu_bg").click(toggle_menu)

$("#menubt").click(toggle_menu)