
      // DOM Elements
      const menuToggle = document.getElementById("menuToggle")
      const navLinks = document.getElementById("navLinks")
      const mobileOverlay = document.getElementById("mobileOverlay")
      const header = document.getElementById("header")
      const contactBtns = document.querySelectorAll(
        "#contactBtn, #contactBtn2, #basicPlanBtn, #photoPlusBtn, #premiumBtn",
      )
      const modalOverlay = document.getElementById("modalOverlay")
      const closeModal = document.getElementById("closeModal")
      const contactForm = document.getElementById("contactForm")
      const packageSelect = document.getElementById("package")
      const fadeElements = document.querySelectorAll(".fade-in")
      const submitBtn = document.getElementById("submitBtn")
      const formMessage = document.getElementById("formMessage")

      // Toggle mobile navigation with animation
      let isMenuOpen = false

      function toggleMobileMenu() {
        isMenuOpen = !isMenuOpen

        if (isMenuOpen) {
          navLinks.classList.add("active")
          mobileOverlay.classList.add("active")
          document.body.style.overflow = "hidden"
          menuToggle.innerHTML = '<i class="fas fa-times"></i>'
          menuToggle.setAttribute("aria-expanded", "true")
        } else {
          navLinks.classList.remove("active")
          mobileOverlay.classList.remove("active")
          document.body.style.overflow = "auto"
          menuToggle.innerHTML = '<i class="fas fa-bars"></i>'
          menuToggle.setAttribute("aria-expanded", "false")
        }
      }

      // Mobile menu toggle
      menuToggle.addEventListener("click", e => {
        e.stopPropagation()
        toggleMobileMenu()
      })

      // Close mobile menu when clicking on overlay
      mobileOverlay.addEventListener("click", () => {
        if (isMenuOpen) {
          toggleMobileMenu()
        }
      })

      // Close mobile menu when clicking on a link
      document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
          if (isMenuOpen) {
            toggleMobileMenu()
          }
        })
      })

      // Close menu when clicking outside on mobile
      document.addEventListener("click", e => {
        if (window.innerWidth < 1024 && isMenuOpen) {
          if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            toggleMobileMenu()
          }
        }
      })

      // Close menu on escape key
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && isMenuOpen) {
          toggleMobileMenu()
        }
      })

      // Header scroll effect
      window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
          header.classList.add("header-scrolled")
        } else {
          header.classList.remove("header-scrolled")
        }
      })

      // Smooth scrolling for anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
          const targetId = this.getAttribute("href")
          if (targetId === "#") return

          const targetElement = document.querySelector(targetId)
          if (targetElement) {
            // Close mobile menu if open
            if (isMenuOpen) {
              toggleMobileMenu()
            }

            e.preventDefault()
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: "smooth",
            })
          }
        })
      })

      // Modal functionality
      contactBtns.forEach(btn => {
        btn.addEventListener("click", e => {
          e.preventDefault()

          // Set selected package based on which button was clicked
          if (btn.id === "basicPlanBtn") {
            packageSelect.value = "Foundation"
          } else if (btn.id === "photoPlusBtn") {
            packageSelect.value = "Growth"
          } else if (btn.id === "premiumBtn") {
            packageSelect.value = "Elevate"
          }

          modalOverlay.classList.add("active")
          document.body.style.overflow = "hidden"
        })
      })

      // Close modal
      closeModal.addEventListener("click", () => {
        modalOverlay.classList.remove("active")
        document.body.style.overflow = "auto"
        resetForm()
      })

      // Close modal when clicking outside
      modalOverlay.addEventListener("click", e => {
        if (e.target === modalOverlay) {
          modalOverlay.classList.remove("active")
          document.body.style.overflow = "auto"
          resetForm()
        }
      })

      // Reset form function
      function resetForm() {
        contactForm.reset()
        formMessage.style.display = "none"
        submitBtn.disabled = false
        submitBtn.innerHTML = "Submit"
      }

      // Form submission - EXACT SAME AS PADEL NATION (SIMPLIFIED)
      contactForm.addEventListener("submit", async (e) => {
        e.preventDefault()
        
        // Get the submit button
        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.innerHTML;
        
        // Change button to loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Create form data object
            const formData = new FormData();
            
            // Add form values - ONLY ESSENTIAL FIELDS
            formData.append('name', document.getElementById('name').value);
            formData.append('email', document.getElementById('email').value);
            formData.append('phone', document.getElementById('phone').value || 'Not provided');
            formData.append('package', document.getElementById('package').value || 'Not specified');
            
            // Add your Web3Forms access key
            formData.append('access_key', '55328f18-0cc5-4078-8dc9-10758fbe3821');
            
            // Add subject line
            formData.append('subject', 'New Inquiry from Mufazzal Media Website');
            
            // Send to Web3Forms
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Success - show success message
                showMessage("Thank you! Your inquiry has been received. I'll contact you within 24 hours.", "success");
                
                // Reset form and close modal after 3 seconds
                setTimeout(() => {
                    contactForm.reset();
                    modalOverlay.classList.remove("active");
                    document.body.style.overflow = "auto";
                }, 3000);
            } else {
                // Error - show error message
                showMessage("Error: " + (data.message || "Unable to send message. Please try again."), "error");
            }
            
        } catch (error) {
            console.error('Error:', error);
            showMessage("Something went wrong. Please email me directly at itsmufazzalphotography@gmail.com", "error");
        } finally {
            // Reset button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
      });

      // Helper function to show messages
      function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.style.display = "block";
        
        if (type === "success") {
          formMessage.style.backgroundColor = "rgba(78, 205, 196, 0.1)";
          formMessage.style.color = "#4ecdc4";
          formMessage.style.border = "1px solid #4ecdc4";
        } else {
          formMessage.style.backgroundColor = "rgba(255, 107, 107, 0.1)";
          formMessage.style.color = "#ff6b6b";
          formMessage.style.border = "1px solid #ff6b6b";
        }
      }

      // Fade-in animation on scroll
      const fadeInOnScroll = () => {
        fadeElements.forEach(element => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 100;

          if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add("visible");
          }
        });
      };

      // Initial check for elements in view
      fadeInOnScroll();

      // Check for elements in view on scroll
      window.addEventListener("scroll", fadeInOnScroll);

      // Initialize on load
      window.addEventListener("DOMContentLoaded", () => {
        fadeInOnScroll();

        // Add a slight delay to hero animation for better effect
        setTimeout(() => {
          document.querySelector(".hero-content").classList.add("visible");
        }, 300);

        // Fix for header spacing on load
        if (window.scrollY > 50) {
          header.classList.add("header-scrolled");
        }
      });

      // Fix viewport height for mobile
      function setVH() {
        let vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty("--vh", `${vh}px`);
      }

      setVH();
      window.addEventListener("resize", setVH);
      window.addEventListener("orientationchange", setVH);