// Booking Form Functionality

document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('booking-form');
    const sessionSelect = document.getElementById('booking-session');
    
    if (!bookingForm) return;
    
    // Update pricing based on session selection
    if (sessionSelect) {
        sessionSelect.addEventListener('change', updatePricing);
    }
    
    // Form submission
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            date: document.getElementById('booking-date').value,
            time: document.getElementById('booking-time').value,
            party: document.getElementById('booking-party').value,
            session: document.getElementById('booking-session').value,
            name: document.getElementById('booking-name').value,
            email: document.getElementById('booking-email').value,
            phone: document.getElementById('booking-phone').value,
            notes: document.getElementById('booking-notes').value
        };
        
        // Validate form
        if (validateBookingForm(formData)) {
            submitBooking(formData);
        }
    });
    
    // Function to update pricing display
    function updatePricing() {
        const session = sessionSelect.value;
        let price = '';
        
        switch(session) {
            case '1-hour':
                price = '$15';
                break;
            case '2-hour':
                price = '$25';
                break;
            case 'student':
                price = '$12';
                break;
        }
        
        // You could update a price display element here if needed
        console.log(`Selected session: ${session}, Price: ${price}`);
    }
    
    // Function to validate booking form
    function validateBookingForm(data) {
        // Check required fields
        if (!data.date || !data.time || !data.party || !data.session || !data.name || !data.email || !data.phone) {
            showNotification('Please fill in all required fields.', 'error');
            return false;
        }
        
        // Validate email
        if (!isValidEmail(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return false;
        }
        
        // Validate phone (basic validation)
        if (data.phone.replace(/\D/g, '').length < 10) {
            showNotification('Please enter a valid phone number.', 'error');
            return false;
        }
        
        // Check if date is in the future
        const selectedDate = new Date(data.date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showNotification('Please select a future date for your booking.', 'error');
            return false;
        }
        
        return true;
    }
    
    // Function to submit booking (simulated)
    function submitBooking(data) {
        // Show loading state
        const submitBtn = bookingForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Booking...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Success simulation
            showNotification(`Thank you, ${data.name}! Your booking for ${data.date} at ${data.time} has been confirmed. We've sent a confirmation to ${data.email}.`, 'success');
            
            // Reset form
            bookingForm.reset();
            
            // Restore button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Scroll to top of booking section
            const bookingSection = document.getElementById('booking');
            if (bookingSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                window.scrollTo({
                    top: bookingSection.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        }, 2000);
    }
    
    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Notification function (reusing from main.js)
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 15px 20px;
            background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            border-radius: 5px;
            box-shadow: 0 3px 10px rgba(0,0,0,0.2);
            z-index: 10000;
            max-width: 400px;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
});