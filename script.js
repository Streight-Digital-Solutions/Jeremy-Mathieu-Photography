const allImages = document.getElementById('all-img');
const imageTitle = document.getElementById('image-title');

function displayAll(){
    if (allImages.style.display == "none"){
        allImages.style.display = "block";
    }
    else{
        allImages.style.display = "none";
    }
    
}


function displayTitle(){
    if(imageTitle.style.visibility == "visible"){
        // RESOURCES: https://www.youtube.com/watch?v=r1iul4uRFuE
        gsap.to('.image-title',{ visibility: 'hidden', duration:2})
    }

    else{
        gsap.to('.image-title',{ visibility: 'visible', duration:2})
    }
}