let savedNews = [];

async function fetchNews() {
    try {
        const response = await fetch('/api/news');
        const result = await response.json();
        savedNews = result.data;
        
        const grid = document.getElementById('news-grid');
        grid.innerHTML = savedNews.map((n, i) => `
            <div class="col-md-6 col-lg-4">
                <div class="card news-card">
                    <img src="${n.image}" class="card-img-top" alt="tech">
                    <div class="card-body">
                        <small class="text-warning fw-bold">#${i+1} - ${n.source}</small>
                        <h5 class="mt-2 text-white fw-bold">${n.title}</h5>
                        <p class="small text-secondary">${n.description}</p>
                    </div>
                </div>
            </div>
        `).join('');
        
        document.getElementById('loader').classList.add('d-none');
        grid.classList.remove('d-none');
    } catch (e) {
        console.log(e);
    }
}

document.getElementById('btnDownload').onclick = () => {
    let text = "=== REPORTE TECH-SCAN v9 ===\n\n";
    savedNews.forEach((n, i) => text += `${i+1}. ${n.title}\n${n.description}\n\n`);
    const blob = new Blob([text], {type: 'text/plain'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Reporte_Tech.txt';
    a.click();
};

window.onload = fetchNews;