<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Demonzo Network</title>
  <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css" />
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@500&family=Poppins:wght@300;400;600&display=swap');
    * {margin:0;padding:0;box-sizing:border-box;}
    body {
      font-family:'Poppins',sans-serif;
      color:#fff;
      background:radial-gradient(circle at top,#001f3f,#000814);
      overflow-x:hidden;
    }

    /* LOADING */
    #loading {
      position:fixed;top:0;left:0;width:100%;height:100%;
      background:#000814;display:flex;justify-content:center;align-items:center;
      z-index:3000;flex-direction:column;transition:opacity .8s ease,visibility .8s ease;
    }
    .loader {
      width:60px;height:60px;border:6px solid rgba(0,191,255,0.3);
      border-top-color:#00bfff;border-radius:50%;animation:spin 1s linear infinite;margin-bottom:15px;
    }
    @keyframes spin {to{transform:rotate(360deg);}}
    #loading h2 {font-family:'Orbitron',sans-serif;color:#00bfff;text-shadow:0 0 15px #00bfff;letter-spacing:2px;font-size:1.2em;}

    /* WELCOME */
    #welcome {
      position:fixed;top:0;left:0;width:100%;height:100%;
      background:radial-gradient(circle at top,#001f3f,#000814);
      display:flex;flex-direction:column;justify-content:center;align-items:center;
      z-index:2000;opacity:0;visibility:hidden;transition:opacity .8s ease,visibility .8s ease;
    }
    #welcome.active {opacity:1;visibility:visible;}
    #welcome h1 {
      font-family:'Orbitron',sans-serif;font-size:2.5em;color:#00bfff;
      text-shadow:0 0 20px #00bfff;letter-spacing:2px;animation:glow 2s infinite alternate;
    }
    @keyframes glow {
      from {text-shadow:0 0 10px #00bfff;}
      to {text-shadow:0 0 25px #00bfff;}
    }
    #welcome button {
      margin-top:25px;background:#00bfff;color:#fff;border:none;padding:12px 28px;
      font-size:1em;border-radius:10px;cursor:pointer;box-shadow:0 0 15px #00bfff;
      transition:.3s;animation:fadeInUp 1.5s ease forwards;
    }
    #welcome button:hover {background:#008ccc;box-shadow:0 0 25px #00bfff;}
    @keyframes fadeInUp {
      from {opacity:0;transform:translateY(30px);}
      to {opacity:1;transform:translateY(0);}
    }

    /* HEADER */
    header {
      position:fixed;width:100%;background:rgba(0,0,50,0.8);backdrop-filter:blur(8px);
      display:flex;justify-content:space-between;align-items:center;padding:15px 40px;z-index:1000;
    }
    header h1 {font-family:'Orbitron',sans-serif;font-size:1.5em;color:#00bfff;letter-spacing:2px;text-shadow:0 0 10px #00bfff;}
    nav a {color:#fff;text-decoration:none;margin:0 15px;transition:0.3s;}
    nav a:hover {color:#00bfff;text-shadow:0 0 8px #00bfff;}
    
    /* SECTIONS */
    section {min-height:100vh;padding:100px 60px 60px;display:flex;flex-direction:column;justify-content:center;}
    #home {background:linear-gradient(180deg,rgba(0,0,60,0.8),#000814);text-align:center;}
    #home h2 {font-family:'Orbitron',sans-serif;font-size:3em;margin-bottom:20px;color:#00bfff;text-shadow:0 0 15px #00bfff;}
    #home p {max-width:700px;margin:0 auto;font-size:1.2em;}

    /* PRODUK */
    #produk {background:linear-gradient(180deg,#000814,#001f3f);}
    #produk h2 {font-family:'Orbitron',sans-serif;color:#00bfff;text-align:center;margin-bottom:40px;}
    .produk-list {
      display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:30px;
    }
    .produk-item {
      background:rgba(255,255,255,0.05);
      padding:25px;border-radius:15px;text-align:center;
      transition:transform 0.4s,box-shadow 0.4s;
    }
    .produk-item:hover {transform:translateY(-10px);box-shadow:0 0 20px #00bfff;}
    .produk-item h3 {color:#00bfff;margin-bottom:10px;font-family:'Orbitron',sans-serif;}
    .produk-item p {line-height:1.6;}

    /* GALERY */
    #galery {
      background:linear-gradient(180deg,#001f3f,#000814);
      text-align:center;
    }
    #galery h2 {
      font-family:'Orbitron',sans-serif;color:#00bfff;margin-bottom:40px;
    }
    .gallery-grid {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
      gap:20px;
    }
    .gallery-grid img {
      width:100%;height:220px;object-fit:cover;border-radius:10px;
      transition:transform 0.4s,box-shadow 0.4s;
    }
    .gallery-grid img:hover {
      transform:scale(1.05);
      box-shadow:0 0 20px #00bfff;
    }

    /* ABOUT */
    #about h2 {
      font-family:'Orbitron',sans-serif;color:#00bfff;margin-bottom:20px;
    }
    #about p {max-width:800px;line-height:1.6;}

    /* SOSMED */
    #sosmed {
      background:linear-gradient(180deg,#000814,#001f3f);
      text-align:center;
    }
    #sosmed h2 {
      font-family:'Orbitron',sans-serif;color:#00bfff;margin-bottom:20px;
    }
    .btn {
      display:inline-block;
      background:#00bfff;color:#fff;
      padding:12px 30px;border-radius:8px;
      text-decoration:none;transition:.3s;
      box-shadow:0 0 15px #00bfff;
      font-weight:bold;
    }
    .btn:hover {background:#008ccc;box-shadow:0 0 25px #00bfff;}

    /* KONTAK & FOOTER */
    #kontak h2 {font-family:'Orbitron',sans-serif;color:#00bfff;margin-bottom:20px;}
    footer {text-align:center;padding:20px;background:rgba(0,0,50,0.8);font-size:.9em;}
    canvas {position:fixed;top:0;left:0;z-index:-1;}
  </style>
</head>
<body>
  <!-- Loading Screen -->
  <div id="loading">
    <div class="loader"></div>
    <h2>Loading Demonzo Network...</h2>
  </div>

  <!-- Welcome Screen -->
  <div id="welcome">
    <h1>Welcome to Demonzo Network</h1>
    <button id="enterBtn">Lanjut</button>
  </div>

  <!-- Background -->
  <canvas id="particles"></canvas>

  <!-- Header -->
  <header>
    <h1>Demonzo Network</h1>
    <nav>
      <a href="#home">Home</a>
      <a href="#produk">Produk</a>
      <a href="#galery">Galery</a>
      <a href="#about">About</a>
      <a href="#sosmed">Sosmed</a>
      <a href="#kontak">Kontak</a>
    </nav>
  </header>

  <!-- HOME -->
  <section id="home" data-aos="fade-up">
    <img src="https://source.unsplash.com/random/800x600?server" alt="Logo Demonzo">
    <h2>Selamat Datang di Demonzo Network</h2>
    <p>Kami menyediakan layanan developer, hosting, dan VPS berkualitas tinggi dengan perlindungan Anti-DDoS terbaik.</p>
  </section>

  <!-- PRODUK -->
  <section id="produk" data-aos="fade-up">
    <h2>Produk & Layanan Kami</h2>
    <div class="produk-list">
      <div class="produk-item" data-aos="zoom-in">
        <h3>🧠 Jasa Developer SAMP</h3>
        <p>Pembuatan server SA:MP profesional, mulai dari mode roleplay, freeroam, hingga custom script unik.</p>
      </div>
      <div class="produk-item" data-aos="zoom-in" data-aos-delay="100">
        <h3>💻 VPS / RDP Premium</h3>
        <p>Layanan VPS dan RDP dengan performa tinggi dan uptime 99.9%. Semua server kami dilengkapi sistem keamanan canggih dan perlindungan Anti-DDoS tingkat enterprise.</p>
      </div>
      <div class="produk-item" data-aos="zoom-in" data-aos-delay="200">
        <h3>🌐 Hosting SAMP</h3>
        <p>Hosting khusus SA:MP dengan kecepatan luar biasa, low latency, serta full proteksi dari serangan DDoS. Ideal untuk komunitas gaming dan server roleplay berskala besar.</p>
      </div>
    </div>
  </section>

  <!-- GALERY -->
  <section id="galery" data-aos="fade-up">
    <h2>Galeri Demonzo Network</h2>
    <div class="gallery-grid">
      <img src="https://source.unsplash.com/random/800x600?server" alt="Galeri 1">
      <img src="https://source.unsplash.com/random/801x601?data" alt="Galeri 2">
      <img src="https://source.unsplash.com/random/802x602?network" alt="Galeri 3">
    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" data-aos="fade-up">
    <h2>Tentang Demonzo Network</h2>
    <p>Demonzo Network adalah penyedia layanan digital modern yang berfokus pada kecepatan, kualitas, dan kemudahan akses.
      Kami menyediakan layanan seperti VPS/RDP, panel hosting SAMP, dan panel bot WhatsApp dengan performa tinggi dan harga terjangkau.
      <br><br>
      Dengan dukungan tim profesional serta infrastruktur server yang andal, kami berkomitmen untuk memberikan pengalaman hosting terbaik bagi semua pengguna — mulai dari individu hingga bisnis skala besar.
    </p>
  </section>

  <!-- SOSMED -->
  <section id="sosmed" data-aos="fade-up">
    <h2>Discord Community</h2>
    <a href="https://discord.gg/AWT699486h" class="btn" target="_blank">Join Discord</a>
    <h2>Youtube Official</h2>
      <a href="https://youtube.com/@botakgabut19" class="btn" target="_blank">Open Youtube</a>
  </section>

  <!-- KONTAK -->
  <section id="kontak" data-aos="fade-up">
    <h2>Hubungi Kami</h2>
    <p>📧 Gmail: demonzonetworkk@gmail.com<br>📱 Join My Discord Community<br>📍 Lokasi: Indonesia</p>
  </section>

  <footer>
    <p>© 2025 Demonzo Network. All rights reserved.</p>
  </footer>

  <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
  <script>
    AOS.init({ duration:1000 });

    window.addEventListener('load', ()=>{
      const loader=document.getElementById('loading');
      const welcome=document.getElementById('welcome');
      setTimeout(()=>{
        loader.style.opacity='0';
        loader.style.visibility='hidden';
        setTimeout(()=>welcome.classList.add('active'),700);
      },1500);
    });

    document.getElementById('enterBtn').addEventListener('click',()=>{
      const welcome=document.getElementById('welcome');
      welcome.style.opacity='0';
      welcome.style.visibility='hidden';
    });

    // Background Particles
    const canvas=document.getElementById('particles'),ctx=canvas.getContext('2d');
    canvas.width=innerWidth;canvas.height=innerHeight;
    const particles=[];
    for(let i=0;i<80;i++){
      particles.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2+1,dx:(Math.random()-.5)*.7,dy:(Math.random()-.5)*.7});
    }
    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#00bfff';
      particles.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();});
    }
    function update(){
      particles.forEach(p=>{
        p.x+=p.dx;p.y+=p.dy;
        if(p.x<0||p.x>canvas.width)p.dx*=-1;
        if(p.y<0||p.y>canvas.height)p.dy*=-1;
      });
    }
    function animate(){draw();update();requestAnimationFrame(animate);}
    animate();
    window.addEventListener('resize',()=>{canvas.width=innerWidth;canvas.height=innerHeight;});
  </script>
</body>
</html>
