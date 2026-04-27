
window.addEventListener("scroll", function() {
  let nav = document.getElementById("navWrap");

  if (window.scrollY > 100) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


    window.addEventListener("scroll", function() {
      let nav = document.getElementById("navWrap");

      if (window.scrollY > 100) {0 
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });



window.addEventListener("scroll", function() {
  let nav = document.getElementById("navWrap");

  if (window.scrollY > 100) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});


    window.addEventListener("scroll", function() {
      let nav = document.getElementById("navWrap");

      if (window.scrollY > 100) {0 
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
    


function changeContent(type, el) {

    // hapus active dari semua tombol
    let buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(btn => btn.classList.remove("active"));

    // tambahin active ke yang diklik
    el.classList.add("active");

    // (lanjut isi konten seperti sebelumnya)
}
let currentType = "about";
let expanded = false;

function changeContent(type) {
     currentType = type; // simpan tab aktif 
     expanded = false;
    const title = document.getElementById("title");
    const content = document.getElementById("content");
    const subTitle = document.getElementById("subTitle");
    const subContent = document.getElementById("subContent");

    expanded = false; // reset read more

    if (type === 'about') {
        title.innerText = "Tujuan Kami Adalah Menjaga Kelestarian Alam";
        content.innerText = "Kami adalah organisasi yang berdedikasi untuk memulihkan ekosistem dan mengedukasi masyarakat tentang pentingnya keberlanjutan. Bersama, kita bisa menciptakan dinia yang lebih hijau untuk generasi mendatang.";
        subTitle.innerText = "TENTANG KAMI";
        subContent.innerText = "Mengurangi dampak pemanasan global melalui aksi nyata.";
    }

    if (type === 'mission') {
        title.innerText = "Misi Kami";
        content.innerText = "Kami berfokus pada aksi nyata dalam menjaga lingkungan alam. Kami dibentuk untuk mengajak dan melalukan perubahan pada alam. Alam yang indah adalah sahabat terbaik kami. ";
        subTitle.innerText = "MISI";
        subContent.innerText = "Melakukan penanaman pohon dan edukasi masyarakat.";
    }

    if (type === 'vision') {
        title.innerText = "Visi Kami";
        content.innerText = "Menjadi organisasi terdepan dalam pelestarian alam. Kami memberikan aksi yang bukan hanya sekedar nyata, namun juga dapat dirasakan akibatnya. Perubahan yang besar akan kami mulai dari saaat ini";
        subTitle.innerText = "VISI";
        subContent.innerText = "Dunia hijau dan berkelanjutan untuk generasi mendatang.";
    }
}

function readMore() {
    const subContent = document.getElementById("subContent");

    if (!expanded) {

        if (currentType === 'about') {
            subContent.innerText += "Kegiatan demi kegiatan untuk perubahan yang lebih spesifik telah kami rancang san susun dengan matang dan siap untuk direalisasikan";
        }

        if (currentType === 'mission') {
            subContent.innerText += "Kami telah melakukan observasi ke beberapa sekolah dan melakukan sosialisasi serta praktik nyata ke siswa mengenai penanaman pohon untuk mencegah bencana alam dan mengurangi kekeringan.";
        }

        if (currentType === 'vision') {
            subContent.innerText += "Kami bukan hanya siap, tapi telah memulai lebih awal untuk menciptakan bumi hijau dan sehat. Bagi kami, bumi sehat membuat penduduk sehat.";
        }

        expanded = true;
    }
}
const slider = document.getElementById('dragContainer');

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.style.cursor = "grabbing";
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.style.cursor = "grab";
});

slider.addEventListener('mouseup', () => {
  isDown = false;
  slider.style.cursor = "grab";
});

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});


