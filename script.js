
const menuButton=document.querySelector('.menu-btn');
const navLinks=document.querySelector('.links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',navLinks.classList.contains('open')?'true':'false')})}
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>navLinks?.classList.remove('open')));
const form=document.querySelector('#contactForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const subject=encodeURIComponent('Website enquiry from '+data.get('name'));const body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\n${data.get('message')}`);window.location.href=`mailto:hello@novatech.example?subject=${subject}&body=${body}`;document.querySelector('#formStatus').textContent='Your email app will open with the enquiry ready to send.'})}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

// SERVICES PAGE - CONTACT FORM AUTO SELECT
const params = new URLSearchParams(window.location.search);
const selectedService = params.get("service");

if (selectedService) {
    const serviceSelect = document.querySelector('#contactForm select[name="service"]');

    if (serviceSelect) {
        let option = [...serviceSelect.options].find(
            item => item.value === selectedService
        );

        if (!option) {
            option = new Option(selectedService, selectedService);
            serviceSelect.add(option);
        }

        serviceSelect.value = selectedService;
    }
}

/* ARYAN WEBSITE INTRO FLOW */

document.addEventListener("DOMContentLoaded", () => {

    const splash = document.getElementById("splashScreen");
    const welcome = document.getElementById("welcomeScreen");
    const startButton = document.getElementById("getStarted");

    if (!splash || !welcome || !startButton) return;

    // Lock scrolling during intro
    document.body.style.overflow = "hidden";

    // First show ARYAN, then show welcome screen
    setTimeout(() => {
        welcome.classList.add("show");
    }, 2100);

    // Get Started opens the actual home page
    startButton.addEventListener("click", () => {

        welcome.classList.add("leave");

        setTimeout(() => {
            welcome.style.display = "none";
            splash.style.display = "none";

            document.body.style.overflow = "";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 650);

    });

});
