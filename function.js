/* function.js - Pondok Pesantren Badridduja */
(function () {
  'use strict';

  // 1. Tahun otomatis di footer
  function setTahun() {
    var el = document.getElementById('tahun');
    if (el) el.textContent = new Date().getFullYear();
  }

  // 2. Tutup menu mobile setelah salah satu link diklik
  function tutupMenuMobile() {
    var menu = document.getElementById('menu');
    if (!menu || typeof bootstrap === 'undefined') return;
    var links = menu.querySelectorAll('a');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });
  }

  // 3. Menandai menu aktif sesuai bagian halaman yang sedang dilihat
  function menuAktifSaatScroll() {
    var navLinks = document.querySelectorAll('.navbar .nav-link[href^="#"]');
    var daftar = [];
    navLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) daftar.push({ link: link, target: target });
    });
    if (!daftar.length) return;

    function perbarui() {
      var posisi = window.scrollY + 120;
      var aktif = daftar[0];
      daftar.forEach(function (item) {
        if (item.target.offsetTop <= posisi) aktif = item;
      });
      // di dasar halaman, anggap bagian terakhir yang aktif
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
        aktif = daftar[daftar.length - 1];
      }
      daftar.forEach(function (item) {
        item.link.classList.toggle('active', item === aktif);
      });
    }
    window.addEventListener('scroll', perbarui, { passive: true });
    perbarui();
  }

  // 4. Bayangan navbar muncul saat halaman di-scroll
  function bayanganNavbar() {
    var nav = document.querySelector('.navbar');
    if (!nav) return;
    function cek() {
      nav.classList.toggle('shadow-sm', window.scrollY > 10);
    }
    window.addEventListener('scroll', cek, { passive: true });
    cek();
  }

  // 5. Pencari gambar otomatis: jika folder images/ tidak ditemukan,
  //    coba lokasi lain (satu folder dengan index.html, dll).
  function cariGambar(nama, selesai) {
    var kandidat = ['images/' + nama, nama, './images/' + nama, '../images/' + nama, 'img/' + nama, 'assets/' + nama];
    (function coba(i) {
      if (i >= kandidat.length) return;
      var tes = new Image();
      tes.onload = function () { selesai(kandidat[i]); };
      tes.onerror = function () { coba(i + 1); };
      tes.src = kandidat[i];
    })(0);
  }

  function pasangGambar() {
    var hero = document.querySelector('.hero');
    var logo = document.querySelector('.navbar-brand img');
    var tentang = document.querySelector('.about-img');

    cariGambar('foto-drone.jpg', function (src) {
      // pakai alamat absolut agar tidak salah dibaca relatif terhadap folder css/
      var abs = new URL(src, document.baseURI).href;
      if (hero) {
        hero.style.backgroundImage =
          'linear-gradient(90deg, rgba(2,6,23,.78), rgba(15,23,42,.40), rgba(15,23,42,.08)), url("' + abs + '")';
      }
      if (tentang) tentang.src = src;
    });
    cariGambar('logo.png', function (src) {
      if (logo) logo.src = src;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setTahun();
    tutupMenuMobile();
    menuAktifSaatScroll();
    bayanganNavbar();
    pasangGambar();
  });
})();
