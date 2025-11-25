function hideBlocks() {
    document.querySelectorAll(".story-block")
        .forEach(el => el.style.display = "none");
}
const wardViews = {
    "ward-1": { center: [-87.676407, 42.049033], zoom: 14 },
    "ward-2": { center: [-87.702213, 42.039064], zoom: 14 },
    "ward-3": { center: [-87.675069, 42.032728], zoom: 14 },
    "ward-4": { center: [-87.685111, 42.045607], zoom: 14 },
    "ward-5": { center: [-87.695437, 42.053815], zoom: 14 },
    "ward-6": { center: [-87.715975, 42.060794], zoom: 14 },
    "ward-7": { center: [-87.6895520, 42.064364], zoom: 14 },
    "ward-8": { center: [-87.694999, 42.021774], zoom: 14 },
    "ward-9": { center: [-87.691066, 42.035910], zoom: 14 }
};


document.addEventListener("DOMContentLoaded", () => {
mapboxgl.accessToken = 'pk.eyJ1IjoieW9uZ3NzaCIsImEiOiJjbWljNm1nejYxZnUyMmpwcmsxNHZudmkzIn0.rhJ3E8kPWyvZ9ZqrD56acw';

const map = new mapboxgl.Map({
    container: 'mapbox-bg',
    style: 'mapbox://styles/mapbox/dark-v11',
    center: [-87.68, 42.045],   
    zoom: 12
});
    // start with ONLY the intro showing
    hideBlocks();
    const intro = document.querySelector("#block-intro");
    if (intro) intro.style.display = "block";

    // click listeners to wards
    document.querySelectorAll(".ward").forEach(ward => {
        ward.addEventListener("click", () => {

            // extract ward number FIRST
            const wardNumber = ward.id.replace("ward-", "");
            const id = ward.id;

            if (wardViews[id]) {
                map.flyTo({
                    center: wardViews[id].center,
                    zoom: wardViews[id].zoom,
                    speed: 0.7,
                    curve: 1.4,
                });
            }
            // update legend 
            // const legend = document.querySelector("#ward-legend");
            // if (legend) {
            //     legend.textContent = `Ward ${wardNumber}`;
            //     legend.classList.add("visible");
            // }

            // remove active class from all wards
            document.querySelectorAll(".ward")
                .forEach(w => w.classList.remove("active"));

            // highlight selected ward
            ward.classList.add("active");

            // hide intro + everything else
            hideBlocks();

            // show correct story block
            const block = document.querySelector(`#block-${wardNumber}`);
            if (block) block.style.display = "block";

            // scroll to story section
            // const top = document.getElementById("block-location").offsetTop;
            // window.scrollTo({
            //     top: top,
            //     behavior: "smooth"
            // });
        });
    });

const tooltip = document.getElementById("tooltip");
const wards = document.querySelectorAll(".ward");

wards.forEach(ward => {
    ward.addEventListener("mousemove", (e) => {
        tooltip.style.left = e.pageX + 10 + "px";
        tooltip.style.top = e.pageY + 10 + "px";
        tooltip.textContent = ward.id.replace("ward-", "Ward ");   // shows the ward ID
        tooltip.style.opacity = 1;
    });

    ward.addEventListener("mouseleave", () => {
        tooltip.style.opacity = 0;
    });
});
});
