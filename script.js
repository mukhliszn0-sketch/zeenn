document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const tabs = document.querySelectorAll('.tab');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show notification
            const tabName = this.querySelector('span').textContent;
            showNotification(`Membuka tab: ${tabName}`);
        });
    });
    
    // Follow button toggle
    const followBtn = document.querySelector('.btn-follow');
    
    followBtn.addEventListener('click', function() {
        if (this.textContent === 'Ikuti') {
            this.textContent = 'Mengikuti';
            this.style.backgroundColor = '#f0f0f0';
            this.style.color = '#262626';
            this.style.border = '1px solid #dbdbdb';
            
            // Update follower count
            const followerCount = document.querySelector('.stat-item:nth-child(2) .stat-number');
            let currentFollowers = parseInt(followerCount.textContent);
            followerCount.textContent = currentFollowers + 1;
            
            showNotification('Anda sekarang mengikuti @vowlff');
        } else {
            this.textContent = 'Ikuti';
            this.style.backgroundColor = '#0095f6';
            this.style.color = 'white';
            this.style.border = 'none';
            
            // Update follower count
            const followerCount = document.querySelector('.stat-item:nth-child(2) .stat-number');
            let currentFollowers = parseInt(followerCount.textContent);
            followerCount.textContent = currentFollowers - 1;
            
            showNotification('Anda berhenti mengikuti @vowlff');
        }
    });
    
    // Message button functionality
    const messageBtn = document.querySelector('.btn-message');
    
    messageBtn.addEventListener('click', function() {
        showNotification('Membuka percakapan dengan @vowlff');
    });
    
    // Story click interaction
    const storyCircles = document.querySelectorAll('.story-circle');
    
    storyCircles.forEach(circle => {
        circle.addEventListener('click', function() {
            if (this.classList.contains('new')) {
                showNotification('Buat cerita baru');
            } else {
                const label = this.parentElement.querySelector('.story-label').textContent;
                showNotification(`Membuka cerita: ${label}`);
            }
            
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
    
    // Profile stats click
    const statItems = document.querySelectorAll('.stat-item');
    
    statItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const labels = ['postingan', 'pengikut', 'mengikuti'];
            const count = this.querySelector('.stat-number').textContent;
            showNotification(`${count} ${labels[index]}`);
        });
    });
    
    // Post click
    const postItems = document.querySelectorAll('.post-item');
    
    postItems.forEach((post, index) => {
        post.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        });
        
        post.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
        
        post.addEventListener('click', function() {
            const likes = [245, 187, 312, 156, 89, 278];
            const comments = [12, 8, 21, 5, 3, 17];
            showNotification(`Postingan ${index + 1}: ${likes[index]} suka, ${comments[index]} komentar`);
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            if (this.value.trim() !== '') {
                showNotification(`Mencari: ${this.value}`);
                this.value = '';
            }
        }
    });
    
    // Header icons functionality
    const headerIcons = document.querySelectorAll('.header-icon');
    const iconLabels = ['Beranda', 'Pesan', 'Jelajahi', 'Notifikasi'];
    
    headerIcons.forEach((icon, index) => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification(`Membuka ${iconLabels[index]}`);
        });
    });
    
    // Bottom nav functionality
    const bottomNavItems = document.querySelectorAll('.bottom-nav .nav-item');
    const navLabels = ['Beranda', 'Cari', 'Buat', 'Notifikasi', 'Profil'];
    
    bottomNavItems.forEach((item, index) => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all
            bottomNavItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');
            
            showNotification(`Membuka ${navLabels[index]}`);
        });
    });
    
    // Profile link click
    const profileLinks = document.querySelectorAll('.profile-link');
    
    profileLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (this.textContent.includes('linktr.ee')) {
                showNotification('Membuka linktr.ee/vowlff');
            }
        });
    });
    
    // Notification function
    function showNotification(message) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Remove notification after animation
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
    
    // Initialize with a welcome message
    setTimeout(() => {
        showNotification('Selamat datang di profil @vowlff 🎵');
    }, 1000);
});