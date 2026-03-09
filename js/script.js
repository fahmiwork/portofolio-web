const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");
hamburger.addEventListener("click", () => {
  // Toggle class active untuk animasi hamburger dan menu navigasi
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Select all nav links
const navLink = document.querySelectorAll(".nav-link");

// Add click event listener to each nav link
navLink.forEach((link) => {
  link.addEventListener("click", function () {
    // Remove 'active' class from all links
    navLink.forEach((nav) => nav.classList.remove("active"));

    // Add 'active' class to the clicked link
    this.classList.add("active");
    navLinks.classList.remove("active");
    hamburger.classList.toggle("active");
  });
});

// Seleksi semua link dengan class "download-link"
const downloadLinks = document.querySelectorAll(".download-link");

downloadLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const filePath = "files/cv.pdf";

    // Membuat elemen <a> untuk download
    const a = document.createElement("a");
    a.href = filePath;
    a.download = filePath.split("/").pop(); // Nama file default
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a); // Hapus elemen setelah klik
  });
});
