document.addEventListener('DOMContentLoaded', () => {
    const slotsList = document.getElementById('slotsList');
    const bookedCount = document.getElementById('bookedCount');
    const remainingCount = document.getElementById('remainingCount');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Update Statistics
    const updateSummary = () => {
        const totalSlots = document.querySelectorAll('.slot').length;
        const booked = document.querySelectorAll('.slot.booked').length;
        const remaining = totalSlots - booked;

        bookedCount.textContent = booked;
        remainingCount.textContent = remaining;
    };

    // Event Delegation for Booking and Canceling
    slotsList.addEventListener('click', (e) => {
        // Handle Booking
        if (e.target.classList.contains('book-btn')) {
            const btn = e.target;
            const slot = btn.closest('.slot');
            
            // Fade out effect
            slot.style.opacity = '0';
            
            setTimeout(() => {
                slot.classList.remove('available');
                slot.classList.add('booked');
                slot.querySelector('.status-label').textContent = 'Booked';
                btn.outerHTML = "<button class='cancel-btn'>Cancel</button>";
                
                // Fade back in
                slot.style.opacity = '1';
                updateSummary();
            }, 200);
        }

        // Handle Canceling
        if (e.target.classList.contains('cancel-btn')) {
            const btn = e.target;
            const slot = btn.closest('.slot');

            // Fade out effect
            slot.style.opacity = '0';
            
            setTimeout(() => {
                slot.classList.remove('booked');
                slot.classList.add('available');
                slot.querySelector('.status-label').textContent = 'Available';
                btn.outerHTML = "<button class='book-btn'>Book Now</button>";
                
                // Fade back in
                slot.style.opacity = '1';
                updateSummary();
            }, 200);
        }
    });

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Manage active state on buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const filterValue = e.target.getAttribute('data-filter');
            const slots = document.querySelectorAll('.slot');

            // Filter slots with a smooth transition
            slots.forEach(slot => {
                const isAvailable = slot.classList.contains('available');
                const isBooked = slot.classList.contains('booked');
                
                if (filterValue === 'all') {
                    slot.style.display = 'flex';
                } else if (filterValue === 'available') {
                    slot.style.display = isAvailable ? 'flex' : 'none';
                } else if (filterValue === 'booked') {
                    slot.style.display = isBooked ? 'flex' : 'none';
                }
            });
        });
    });

    // Initialize counts on page load
    updateSummary();
});