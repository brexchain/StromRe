/* 
  Tesla Masterpiece - BRUTALIST AUDIT
  Aggressive Feedback. No safety buffers.
*/

document.addEventListener('DOMContentLoaded', () => {
    // Initial Graph
    renderGraph([30, 45, 35, 60, 50, 80, 70, 95]);

    // Handle Jitter
    const input = document.querySelector('.minimal-input');
    if (input) {
        input.addEventListener('input', () => {
             const jitter = [30, 45, 35, 60, 50, 80, 70, 95].map(v => v + (Math.random() * 10 - 5));
             renderGraph(jitter);
        });
    }
});

function renderGraph(data) {
    const path = document.getElementById('graph-path');
    if (!path) return;
    const width = 400; const height = 100;
    const stepX = width / (data.length - 1);
    let d = `M 0,${height - (data[0] * height / 100)}`;
    for (let i = 1; i < data.length; i++) {
        const x = i * stepX;
        const y = height - (data[i] * height / 100);
        d += ` L ${x},${y}`; // Raw straight lines for brutalism
    }
    path.setAttribute('d', d);
}

function pullMasterLever() {
    const lever = document.getElementById('master-lever');
    const flash = document.querySelector('.lightning-strike');
    const body = document.body;
    const savingVal = document.getElementById('saving-val');
    
    // 1. VIOLENT FEEDBACK
    lever.style.top = '10%';
    body.classList.add('screen-shake');
    
    // 2. RAW FLASH
    flash.style.opacity = '1';
    
    setTimeout(() => {
        flash.style.transition = 'opacity 0.1s linear';
        flash.style.opacity = '0';
        body.classList.remove('screen-shake');
        
        // Rapid Flicker
        let flickers = 0;
        const interval = setInterval(() => {
            flash.style.opacity = flickers % 2 === 0 ? '0.3' : '0';
            flickers++;
            if (flickers > 10) {
                clearInterval(interval);
                flash.style.opacity = '0';
                lever.style.top = '70%'; 
                
                // DATA SURGE
                savingVal.innerText = '92% OPTIMIZED';
                savingVal.style.color = 'var(--neon-orange)';
                renderGraph([40, 20, 90, 10, 80, 30, 100, 50]);
            }
        }, 30);
    }, 50);
}

function openHUD(view) {
    console.log("BRUTALIST VIEW: " + view);
    // In Brutalist edition, we don't do popups. We change the state of the world.
    const title = document.querySelector('h1');
    title.innerText = view.toUpperCase();
    title.style.color = 'var(--neon-cyan)';
}
