// =====================================
// Flip Cards
// =====================================

document.querySelectorAll(".flip-btn").forEach(button=>{

    button.addEventListener("click",function(e){

        e.preventDefault();

        this.closest(".flip-card").classList.toggle("active");

    });

});

// =====================================
// Scroll Animation
// =====================================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }else{

            entry.target.classList.remove("show");

        }

    });

},{
    threshold:0.25
});

document.querySelectorAll(".animate").forEach(el=>{

    observer.observe(el);

});