// ==================== CORE - MANEJO DE PESTAÑAS ====================

document.querySelectorAll('.tab-button').forEach(button => {
    button.addEventListener('click', function() {
        const tabName = this.getAttribute('data-tab');
        
        document.querySelectorAll('.tab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.getElementById(tabName).classList.add('active');
        this.classList.add('active');
    });
});

document.querySelectorAll('.subtab-button').forEach(button => {
    button.addEventListener('click', function() {
        const tabContent = this.closest('.tab-content');
        const subtabName = this.getAttribute('data-subtab');
        
        tabContent.querySelectorAll('.subtab-content').forEach(tab => {
            tab.classList.remove('active');
        });
        tabContent.querySelectorAll('.subtab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        tabContent.querySelector(`#${subtabName}`).classList.add('active');
        this.classList.add('active');
    });
});