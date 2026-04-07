document.addEventListener('DOMContentLoaded', function() {
    // Password toggle functionality
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁' : '👁‍🗨';
        });
    });

    // Password validation
    const password1 = document.getElementById('password1');
    const password2 = document.getElementById('password2');
    const passwordRules = document.querySelectorAll('[data-rule]');

    if (password1) {
        password1.addEventListener('input', function() {
            validatePassword(this.value);
            matchPasswords();
        });
    }

    if (password2) {
        password2.addEventListener('input', matchPasswords);
    }

    function validatePassword(password) {
        const rules = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        };

        passwordRules.forEach(rule => {
            const ruleName = rule.dataset.rule;
            if (rules[ruleName]) {
                rule.classList.add('valid');
            } else {
                rule.classList.remove('valid');
            }
        });
    }

    function matchPasswords() {
        if (password1 && password2) {
            if (password2.value && password1.value !== password2.value) {
                password2.setCustomValidity("Passwords don't match");
                password2.style.borderColor = 'var(--error-color)';
            } else {
                password2.setCustomValidity('');
                password2.style.borderColor = 'var(--border-color)';
            }
        }
    }

    // Form submission
    const registerForm = document.querySelector('.login-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            // Additional validation can be added here
            const terms = this.querySelector('input[name="terms"]');
            if (!terms.checked) {
                e.preventDefault();
                terms.parentElement.style.color = 'var(--error-color)';
            }
        });
    }
});