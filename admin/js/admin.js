document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    // Performance Chart
    const ctx = document.getElementById('performanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Dec 09', 'Jan 07', 'Feb 10', 'Mar 15', 'Apr 17', 'May 20', 'Jun 23'],
            datasets: [{
                label: 'Organic Traffic',
                data: [40, 60, 45, 80, 75, 95, 85],
                borderColor: '#0ea5e9',
                backgroundColor: 'rgba(14, 165, 233, 0.1)',
                tension: 0.4,
                fill: true,
                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: '#0ea5e9'
            }, {
                label: 'Search Visibility',
                data: [30, 40, 50, 45, 60, 55, 70],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
                fill: true,
                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: '#6366f1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.5)' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: 'rgba(255, 255, 255, 0.5)' }
                }
            }
        }
    });

    // AI Logo Generator Simulation
    const genLogoBtn = document.getElementById('generateLogo');
    genLogoBtn.addEventListener('click', () => {
        genLogoBtn.disabled = true;
        genLogoBtn.textContent = 'Generating...';
        
        setTimeout(() => {
            alert('AI Logo has been generated! Check the media library for the new file.');
            genLogoBtn.disabled = false;
            genLogoBtn.textContent = 'Generate with AI';
        }, 2000);
    });

    // AI Article Assistant Simulation
    const assistBtn = document.getElementById('assistArticle');
    const outcome = document.getElementById('aiOutcome');
    
    assistBtn.addEventListener('click', () => {
        assistBtn.disabled = true;
        assistBtn.textContent = 'Analyzing...';
        outcome.textContent = 'AI is thinking...';
        
        setTimeout(() => {
            outcome.innerHTML = `
                <strong>Generated Outline:</strong><br>
                1. Introduction to the topic<br>
                2. Importance of current trends<br>
                3. Practical implementations<br>
                4. Conclusion & Next steps
            `;
            assistBtn.disabled = false;
            assistBtn.textContent = 'Generate Draft';
            outcome.style.opacity = '1';
        }, 1500);
    });
});
