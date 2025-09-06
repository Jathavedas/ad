 // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all feature cards
        document.querySelectorAll('.feature-card').forEach(card => {
            observer.observe(card);
        });

        // Smooth scroll function
        function scrollToContact() {
            document.querySelector('.whatsapp-float').scrollIntoView({ 
                behavior: 'smooth' 
            });
        }

        // WhatsApp function (replace with actual number)
        function openWhatsApp() {
            const message = encodeURIComponent("Hi! I'm interested in starting a seal manufacturing unit. Can you provide more details?");
            window.open(`https://wa.me/+918921137581?text=${message}`, '_blank');
        }

        // Add floating animation to profit calculator
        const profitCalc = document.querySelector('.profit-calculator');
        if (profitCalc) {
            profitCalc.addEventListener('mouseenter', () => {
                profitCalc.style.transform = 'scale(1.02) rotate(1deg)';
            });
            
            profitCalc.addEventListener('mouseleave', () => {
                profitCalc.style.transform = 'scale(1) rotate(0deg)';
            });
        }

        // Add number counting animation
        function animateNumbers() {
            const numbers = document.querySelectorAll('.profit-item span:last-child');
            numbers.forEach(num => {
                if (num.textContent.includes('₹')) {
                    const finalValue = num.textContent;
                    let currentValue = 0;
                    const increment = 100;
                    
                    const counter = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= parseInt(finalValue.replace(/[^\d]/g, ''))) {
                            num.innerHTML = finalValue;
                            clearInterval(counter);
                        } else {
                            num.innerHTML = `<strong>₹${currentValue.toLocaleString()}</strong>`;
                        }
                    }, 50);
                }
            });
        }

        // Trigger number animation when profit section is visible
        const profitSection = document.querySelector('.profit-section');
        const profitObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                setTimeout(animateNumbers, 500);
                profitObserver.unobserve(profitSection);
            }
        });
        
        profitObserver.observe(profitSection);