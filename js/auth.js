// Authentication JavaScript
const Auth = {
    // Toggle password visibility
    togglePasswordVisibility() {
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        passwordInputs.forEach(input => {
            const toggleBtn = input.parentElement.querySelector('.password-toggle');
            if (input.type === 'password') {
                input.type = 'text';
                toggleBtn.querySelector('.eye-icon').textContent = '🙈';
            } else {
                input.type = 'password';
                toggleBtn.querySelector('.eye-icon').textContent = '👁️';
            }
        });
    },

    // Login functionality
    async login(event) {
        event.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('remember-me').checked;

        // Show loading state
        this.showLoading(true);

        try {
            // Simulate API call
            await this.simulateApiCall();

            // Validate credentials (demo validation)
            if (email === 'demo@taskflow.com' && password === 'demo123') {
                // Success - redirect to main app
                this.showSuccess('Login successful! Redirecting...');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                // Show error
                this.showError('Invalid email or password. Please try again.');
            }
        } catch (error) {
            this.showError('Login failed. Please check your connection and try again.');
        } finally {
            this.showLoading(false);
        }
    },

    // Signup functionality
    async signup(event) {
        event.preventDefault();

        const formData = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            company: document.getElementById('company').value,
            password: document.getElementById('password').value,
            confirmPassword: document.getElementById('confirm-password').value,
            terms: document.getElementById('terms').checked,
            newsletter: document.getElementById('newsletter').checked
        };

        // Validate form
        if (!this.validateSignupForm(formData)) {
            return;
        }

        // Show loading state
        this.showLoading(true);

        try {
            // Simulate API call
            await this.simulateApiCall();

            // Show success modal
            this.showSignupSuccess();

        } catch (error) {
            this.showError('Signup failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    },

    // Validate signup form
    validateSignupForm(data) {
        if (!data.firstName || !data.lastName) {
            this.showError('Please enter your full name.');
            return false;
        }

        if (!data.email || !this.isValidEmail(data.email)) {
            this.showError('Please enter a valid email address.');
            return false;
        }

        if (data.password.length < 8) {
            this.showError('Password must be at least 8 characters long.');
            return false;
        }

        if (data.password !== data.confirmPassword) {
            this.showError('Passwords do not match.');
            return false;
        }

        if (!data.terms) {
            this.showError('Please accept the Terms of Service and Privacy Policy.');
            return false;
        }

        return true;
    },

    // Check password strength
    checkPasswordStrength(password) {
        let strength = 0;
        let feedback = [];

        if (password.length >= 8) strength++;
        else feedback.push('At least 8 characters');

        if (/[a-z]/.test(password)) strength++;
        else feedback.push('Lowercase letter');

        if (/[A-Z]/.test(password)) strength++;
        else feedback.push('Uppercase letter');

        if (/[0-9]/.test(password)) strength++;
        else feedback.push('Number');

        if (/[^A-Za-z0-9]/.test(password)) strength++;
        else feedback.push('Special character');

        return { strength, feedback };
    },

    // Update password strength indicator
    updatePasswordStrength() {
        const password = document.getElementById('password').value;
        const strengthBar = document.getElementById('strength-bar');
        const strengthText = document.getElementById('strength-text');

        const { strength } = this.checkPasswordStrength(password);

        const percentage = (strength / 5) * 100;
        strengthBar.style.width = percentage + '%';

        const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
        const colors = ['#fb6340', '#fbb140', '#f5a623', '#2dce89', '#2dce89'];

        strengthBar.style.background = colors[strength - 1] || '#fb6340';
        strengthText.textContent = strength > 0 ? labels[strength - 1] : 'Password strength';
        strengthText.style.color = colors[strength - 1] || '#fb6340';
    },

    // Social login methods
    async loginWithGoogle() {
        this.showLoading(true);
        try {
            await this.simulateApiCall();
            this.showSuccess('Google login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } catch (error) {
            this.showError('Google login failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    },

    async loginWithGitHub() {
        this.showLoading(true);
        try {
            await this.simulateApiCall();
            this.showSuccess('GitHub login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } catch (error) {
            this.showError('GitHub login failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    },

    async loginWithMicrosoft() {
        this.showLoading(true);
        try {
            await this.simulateApiCall();
            this.showSuccess('Microsoft login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } catch (error) {
            this.showError('Microsoft login failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    },

    // Social signup methods
    async signupWithGoogle() {
        this.showLoading(true);
        try {
            await this.simulateApiCall();
            this.showSignupSuccess();
        } catch (error) {
            this.showError('Google signup failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    },

    async signupWithGitHub() {
        this.showLoading(true);
        try {
            await this.simulateApiCall();
            this.showSignupSuccess();
        } catch (error) {
            this.showError('GitHub signup failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    },

    async signupWithMicrosoft() {
        this.showLoading(true);
        try {
            await this.simulateApiCall();
            this.showSignupSuccess();
        } catch (error) {
            this.showError('Microsoft signup failed. Please try again.');
        } finally {
            this.showLoading(false);
        }
    },

    // Modal management
    showForgotPassword() {
        document.getElementById('forgot-password-modal').classList.remove('hidden');
    },

    closeForgotPasswordModal() {
        document.getElementById('forgot-password-modal').classList.add('hidden');
    },

    showTerms() {
        document.getElementById('terms-modal').classList.remove('hidden');
    },

    closeTermsModal() {
        document.getElementById('terms-modal').classList.add('hidden');
    },

    showPrivacy() {
        document.getElementById('privacy-modal').classList.remove('hidden');
    },

    closePrivacyModal() {
        document.getElementById('privacy-modal').classList.add('hidden');
    },

    showSignupSuccess() {
        document.getElementById('success-modal').classList.remove('hidden');
    },

    showError(message) {
        document.getElementById('error-message').textContent = message;
        document.getElementById('error-modal').classList.remove('hidden');
    },

    closeErrorModal() {
        document.getElementById('error-modal').classList.add('hidden');
    },

    showSuccess(message) {
        // Create success message element if it doesn't exist
        let successEl = document.querySelector('.success-message');
        if (!successEl) {
            successEl = document.createElement('div');
            successEl.className = 'success-message';
            document.querySelector('.auth-form').prepend(successEl);
        }
        successEl.textContent = message;
        successEl.style.display = 'block';
        successEl.style.color = '#2dce89';
        successEl.style.padding = '0.75rem';
        successEl.style.background = '#f0f9ff';
        successEl.style.border = '1px solid #2dce89';
        successEl.style.borderRadius = '8px';
        successEl.style.marginBottom = '1rem';
    },

    showLoading(show) {
        const btn = document.querySelector('.btn-primary');
        const spinner = btn.querySelector('.btn-spinner');
        const text = btn.querySelector('.btn-text');

        if (show) {
            spinner.classList.remove('hidden');
            text.style.display = 'none';
            btn.disabled = true;
        } else {
            spinner.classList.add('hidden');
            text.style.display = 'inline';
            btn.disabled = false;
        }
    },

    // Utility functions
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    async simulateApiCall() {
        return new Promise(resolve => setTimeout(resolve, 1500));
    },

    async sendResetEmail() {
        const email = document.getElementById('reset-email').value;
        if (!email || !this.isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        this.closeForgotPasswordModal();
        this.showSuccess('Password reset email sent! Check your inbox.');
    },

    async resendVerification() {
        this.showSuccess('Verification email resent! Check your inbox.');
    }
};

// Initialize password strength checker
document.addEventListener('DOMContentLoaded', function() {
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.addEventListener('input', () => Auth.updatePasswordStrength());
    }
});