(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */

  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.pointerEvents = 'none';
        setTimeout(() => preloader.remove(), 1000);
      }, 2500); // delay to show full thunder and scan
    });
  }
  
  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  // Delay AOS init until loader is gone
   window.addEventListener('load', () => {
     setTimeout(() => {
       aosInit(); // init AOS after loader fade out
     }, 2600); // make sure this is slightly more than your loader fade-out time
   });

     // Force-refresh animations
  document.querySelectorAll("[data-aos]").forEach(el => {
    el.classList.remove("aos-animate");
  });
  AOS.refreshHard();


  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);


/**
 * Animate Steps Sequentially
 */
document.addEventListener("DOMContentLoaded", () => {
  const blocks = document.querySelectorAll(".block");

  function animateBlocks() {
      blocks.forEach((block, index) => {
          setTimeout(() => {
              block.style.opacity = "1";
              block.style.transform = "translateY(0)";
          }, index * 400);
      });
  }

  animateBlocks();
});

/**
 * external animation code for animations
 */
document.addEventListener("DOMContentLoaded", function () {
  let section = document.querySelector("process-section"); // Change to your section's class
  let animatedBoxes = document.querySelectorAll(".animated-box"); // Target animated elements
  
  let observer = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animatedBoxes.forEach((box, index) => {
            setTimeout(() => {
              box.classList.add("animate"); // Add animation class
            }, index * 200); // Delay effect
          });
          observer.unobserve(entry.target); // Stop observing after animation
        }
      });
    },
    { threshold: 0.3 } // Trigger animation when 30% of the section is visible
  );

  if (section) {
    observer.observe(section);
  }
});



VanillaTilt.init(document.querySelector(".tilt"), {
  max: 10,
  speed: 400,
  glare: true,
  "max-glare": 0.3
});



document.addEventListener("DOMContentLoaded", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const plan = urlParams.get("plan");

  if (plan) {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }

    const messageInput = document.querySelector("textarea[name='message']");
    if (messageInput) {
      const planMessages = {
        //Digital Marketing
        social_media_management: "Hi there! I’m interested in the Social Media Management plan priced at $50/month. Could you please share more details about what's included?",
        seo_and_sem: "Hello! I’d love to learn more about the SEO & SEM package for $100/month. Can you provide a breakdown of the features and benefits?",
        meta_ads: "Hi! I’m considering the Meta Ads plan at $150/month. Could you walk me through what’s covered in this service?",
        meta_suite_and_ads_manager: "Hey! I’m really interested in the Meta Suite & Ads Manager plan for $200/month. I’d appreciate it if you could send me all the details.",

        //Full Stack Development
        custom_web_development: `Hello, I'm interested in your Custom Web Development service ($350/project). I’m looking for a tailor-made website with full-stack development, CMS integration, and an SEO-friendly structure. Please share more details.`,
        landing_Page_development: `Hi there, I'm looking into your Landing Page Development service ($175/page). I need a high-converting, mobile-responsive landing page with SEO optimization and custom animations. Let me know how we can proceed.`,
        web_portal_development: `Hello, I’m interested in your Web Portal Development service ($525/project). I’m looking to build a secure, scalable portal with multi-user login, API integrations, dashboards, and real-time data processing. Please send more details.`,
        website_redesign_and_revamp: `Hi, I’d like to inquire about your Website Redesign & Revamp service ($280/project). I'm looking to modernize my website with better UI/UX, SEO enhancement, and performance improvements. Let’s discuss further.`,
        chatbot_and_ai_integration: `Hey, I’m interested in the Chatbot & AI Integration service ($420/integration). I want to automate customer support with a custom AI chatbot and need help with integration and analytics. Please reach out!`,

        //Graphic Design
        basic: `Hi! I'm interested in the Basic Graphics Design package ($30/project). I'd like a logo design (with 3 concepts), business card, letterhead & envelope, a 5-page company profile, and a social media kit. Please provide more details.`,
        standard: `Hello! I want to learn more about the Standard Graphics Design package ($80/project). I need a complete brand identity, stationery design, a 10-page company profile, 10 custom social media posts, and 1-page UI/UX design. Looking forward to your response.`,
        professional: `Hi there, I’m considering the Professional Graphics Design package ($150/project). I’m looking for advanced brand building, a 20-page company profile, 3-page UI & UX design, a social media kit with 20 posts, and print/packaging designs. Please guide me further.`,
        ultimate: `Hey! I’d like to go with the Ultimate Graphics Design package ($250/project). I need complete corporate identity design, 30+ page company profile, full website/app UI & UX, full social media management, and custom print & packaging designs. Let’s get started!`,

        //product photography
        e_commerce_photography: `Hi! I'm interested in the E-commerce Photography package ($25/session). I need 10 high-quality images with white or transparent backgrounds, basic editing and retouching, and some lifestyle shots. Please share booking details.`,
        lifestyle_photography: `Hello! I’d like to go with the Lifestyle Photography package ($40/session). I’m looking for 15 creative lifestyle images with indoor/outdoor shooting. I might need model coordination too. Can you guide me through the next steps?`,
        commercial_photography: `Hey! I'm interested in the Commercial Photography package ($60/session). I want 20 professional images with studio/outdoor setups, advanced retouching, product styling, and social media optimization. Let's get started!`,
        advanced_360_photography: `Hi, I’d like to book the 360-Degree Photography package ($80/session). I need interactive 360° product views, multiple angle shots, background removal, and possibly video animations. Kindly send more info.`,
        editing_and_retouching: `Hi! I’d like to use the Editing & Retouching service ($15/image). I’m looking for color correction, background removal, high-end retouching, product enhancement, and shadow/reflection effects. Let me know how to proceed.`,

        //Commercial VideoGraphy
        corporate_video_production: "Hi! I'm interested in the Corporate Video Production service for $250/project. Could you provide more details about what’s included?",
        product_promotional_video: "Hello! I’d like to know more about the Product Promotional Videos package priced at $300/project. Can you share what services are covered?",
        social_media_video_ads: "Hey! I’m looking into the Social Media Video Ads option at $150/ad. Could you walk me through the details?",
        event_videography: "Hi there! I’m curious about the Event Videography service for $400/event. Please send over more information on what this includes.",
        post_production_and_editing: "Hello! I’m interested in the Post-Production & Editing package for $200/project. Could you tell me more about the features and deliverables?",

        //Content Creation
        blog_writing: "Hi! I’m interested in your Blog Writing service priced at $30/article. Could you share more details about the process and what’s included?",
        social_media_content: "Hello! I’d like to know more about the Social Media Content plan for $50/month. Can you tell me what platforms are covered and how it works?",
        video_content_creation: "Hey! I’m looking into the Video Content Creation service at $80/video. Please provide more info about what’s included and how revisions work.",
        seo_content_writing: "Hi there! I’m interested in the SEO Content Writing option for $70/article. Can you give me more insight into your approach and timelines?",
        copywriting_services: "Hello! I’d love to know more about your Copywriting Services priced at $100/project. What’s included and how do you approach content strategy?"
        
      };

      const message = planMessages[plan];
      if (message) {
        messageInput.value = message;
      }
    }
  }
});



})();