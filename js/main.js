
const introVideo = document.querySelector('.video-index video');
if (introVideo) {
  introVideo.autoplay = true;
  introVideo.loop = true;
  introVideo.playsInline = true;
  introVideo.setAttribute('autoplay', '');
  introVideo.setAttribute('loop', '');
  introVideo.setAttribute('muted', '');
  introVideo.setAttribute('playsinline', '');
  introVideo.setAttribute('webkit-playsinline', '');
  introVideo.defaultMuted = true;
  introVideo.muted = true;

  let playRequestInFlight = false;
  const retryEvents = ['touchstart', 'pointerdown', 'click', 'keydown'];
  const removePlaybackRetries = () => {
    retryEvents.forEach((eventName) => {
      document.removeEventListener(eventName, startIntroVideo);
    });
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  };
  const startIntroVideo = () => {
    if (!introVideo.paused || playRequestInFlight || introVideo.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) return;

    playRequestInFlight = true;
    const playback = introVideo.play();
    if (playback && typeof playback.then === 'function') {
      playback.then(removePlaybackRetries).catch(() => {
        playRequestInFlight = false;
      });
    } else {
      playRequestInFlight = false;
    }
  };
  const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible') startIntroVideo();
  };

  introVideo.addEventListener('loadeddata', startIntroVideo);
  introVideo.addEventListener('canplay', startIntroVideo);
  introVideo.addEventListener('playing', removePlaybackRetries, { once: true });
  retryEvents.forEach((eventName) => {
    document.addEventListener(eventName, startIntroVideo, { passive: true });
  });
  document.addEventListener('visibilitychange', handleVisibilityChange);
  if (introVideo.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) startIntroVideo();
}

window.onscroll = function () {
  let navbar = document.getElementById("navbar");
  let letras = document.querySelectorAll(".letra-menu");
  let logo1 = document.querySelector(".logo-1");
  let logo2 = document.querySelector(".logo-2");

  if (window.pageYOffset > 50) {
    logo1.style.display = "none";
    logo2.style.display = "block";
  } else {
    logo1.style.display = "block";
    logo2.style.display = "none";
  }

  if (window.pageYOffset > 50) {
    navbar.classList.add("scrolled");
    letras.forEach(function (letra) {
      letra.classList.add("scrolled");
    });
  } else {
    navbar.classList.remove("scrolled");
    letras.forEach(function (letra) {
      letra.classList.remove("scrolled");
    });
  }
};



const thumbnails = document.querySelectorAll('.gallery-slide');
const teamSection = document.querySelector('#equipo');
const featured = document.querySelector('.featured');
const featuredContent = document.querySelector('.featured-content');
const galleryContainer = document.querySelector('.gallery-container-main');
const featuredImg = document.querySelector('.featured-img');
const description = document.querySelector('.description');
const title = document.querySelector('.title-description');
const arrowRight = document.querySelector('.next');
const arrowLeft = document.querySelector('.prev');
const closeBtn = document.querySelector('.close-btn');

let currentIndex = -1;

function showFeaturedImage(index) {
    if (index < 0 || index >= thumbnails.length) return;

    const thumbnail = thumbnails[index];

    const img = thumbnail.querySelector('img');
    const h2 = thumbnail.querySelector('h2');
    const p = thumbnail.querySelector('p');

    if (img && h2 && p) {
        const isOpening = currentIndex === -1;
        teamSection.classList.add('has-featured');
        featured.style.display = 'flex';
        featuredImg.src = img.src;
        featuredImg.alt = img.alt || h2.textContent;
        title.textContent = h2.textContent;
        description.textContent = p.textContent;

        currentIndex = index;

      if (isOpening) {
        requestAnimationFrame(() => {
          featuredContent.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      }
    }
}

thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        showFeaturedImage(index);
    });
});

arrowLeft.addEventListener('click', () => {
    if (currentIndex === -1) return;
    const newIndex = (currentIndex - 1 + thumbnails.length) % thumbnails.length;
    showFeaturedImage(newIndex);
});

arrowRight.addEventListener('click', () => {
    if (currentIndex === -1) return;
    const newIndex = (currentIndex + 1) % thumbnails.length;
    showFeaturedImage(newIndex);
});

closeBtn.addEventListener('click', () => {
    featured.style.display = 'none';
  teamSection.classList.remove('has-featured');
    currentIndex = -1;
    requestAnimationFrame(() => {
        galleryContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

const toggleBtn = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');
const menuItems = document.querySelectorAll('.menu li a');

toggleBtn.addEventListener('click', () => {
navbar.classList.toggle('active');

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    navbar.classList.remove('active');
    });
});
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1024) {
    navbar.classList.remove("active");
  }
});



const filterItem = document.querySelector(".items");
const filterImg = document.querySelectorAll(".gallery .image");

window.onload = ()=>{
  filterItem.onclick = (selectedItem)=>{ 
    if(selectedItem.target.classList.contains("item")){ 
      filterItem.querySelector(".active").classList.remove("active");
      selectedItem.target.classList.add("active");
      let filterName = selectedItem.target.getAttribute("data-name");
      filterImg.forEach((image) => {
        let filterImges = image.getAttribute("data-name");
        if((filterImges == filterName) || (filterName == "all")){
          image.classList.remove("hide");
          image.classList.add("show");
        }else{
          image.classList.add("hide");
          image.classList.remove("show");
        }
      });
    }
  }
  for (let i = 0; i < filterImg.length; i++) {
    filterImg[i].setAttribute("onclick", "preview(this)");
  }
}

const previewBox = document.querySelector(".preview-box"),
categoryName = previewBox.querySelector(".title p"),
previewImg = previewBox.querySelector("img"),
closeIcon = previewBox.querySelector(".icon"),
shadow = document.querySelector(".shadow");


const btnNosotros = document.querySelector('a[href="#nosotros"]');

btnNosotros.addEventListener('click', (e) => {
  e.preventDefault();

  const section = document.querySelector('#nosotros');

  section.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
});

