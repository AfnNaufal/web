// JS for Naufal's portfolio: greeting, year, and theme toggle
function applyGreeting(){
	const greet = document.getElementById('greeting');
	if (!greet) return;
	const hours = new Date().getHours();
	const part = hours < 12 ? 'Pagi' : (hours < 18 ? 'Sore' : 'Malam');
	greet.textContent = `Halo, saya Naufal — Web Programmer. Selamat ${part}!`;
}

function applyYear(){
	const yearEl = document.getElementById('currentYear');
	if (yearEl) yearEl.textContent = new Date().getFullYear();
}

function setTheme(theme){
	if(theme === 'dark') document.body.classList.add('dark'); else document.body.classList.remove('dark');
	try{ localStorage.setItem('theme', theme); }catch(e){}
	const btn = document.getElementById('themeToggle');
	if(btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme(){
	const isDark = document.body.classList.contains('dark');
	setTheme(isDark ? 'light' : 'dark');
}

document.addEventListener('DOMContentLoaded', () => {
	applyGreeting();
	applyYear();

	// Restore theme
	const saved = (()=>{try{return localStorage.getItem('theme')}catch(e){return null}})();
	if(saved) setTheme(saved); else {
		// prefer dark if system prefers
		const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
		setTheme(prefersDark ? 'dark' : 'light');
	}

	const toggle = document.getElementById('themeToggle');
	if(toggle) toggle.addEventListener('click', toggleTheme);

	// Initialize AOS (Animate On Scroll) if available
	if(window.AOS && typeof window.AOS.init === 'function'){
		AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });
		// small timeout to allow CSS styles to apply
		setTimeout(()=>{ document.querySelectorAll('[data-aos]').forEach(el=>el.style.opacity=''); }, 50);
	}
});
