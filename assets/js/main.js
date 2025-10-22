document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('year').textContent=new Date().getFullYear();
  const form=document.getElementById('contactForm'); const status=document.getElementById('status');
  form.addEventListener('submit',e=>{e.preventDefault(); status.textContent='Sending...';
    setTimeout(()=>{status.textContent='Message sent! (mock)'; form.reset();},1000);
  });
});