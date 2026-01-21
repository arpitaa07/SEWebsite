function filterEvents(e){const s=document.querySelectorAll(".event-card");document.querySelectorAll(".filter-btn").forEach(t=>{t.classList.remove("active"),t.textContent.toLowerCase().includes(e==="all"?"all":e)&&t.classList.add("active")}),s.forEach(t=>{e==="all"||t.classList.contains(e)?(t.style.display="flex",t.style.animation="fadeIn 0.5s ease forwards"):t.style.display="none"})}if(!document.getElementById("dynamic-styles")){const e=document.createElement("style");e.id="dynamic-styles",e.innerHTML=`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `,document.head.appendChild(e)}
