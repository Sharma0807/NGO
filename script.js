        // Mobile Menu Toggle
        document.querySelector('.mobile-menu').addEventListener('click', function () {
            document.querySelector('.nav-links').style.display =
                document.querySelector('.nav-links').style.display === 'flex' ? 'none' : 'flex';
        });

        // Donation Amount Selection
        document.querySelectorAll('.donation-amount').forEach(amount => {
            amount.addEventListener('click', function () {
                document.querySelectorAll('.donation-amount').forEach(a => a.classList.remove('selected'));
                this.classList.add('selected');
            });
        });

        // Smooth Scroll
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Form Submission
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                alert('Thank you for your message! We will get back to you soon.');
                form.reset();
            });
        });
