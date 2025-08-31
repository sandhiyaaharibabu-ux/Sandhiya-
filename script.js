
<!DOCTYPE html>

<html lang="en">

<head>

  <meta charset="UTF-8">

  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Sandhiya | Portfolio</title>

  <style>

    * {

      margin: 0;

      padding: 0;

      box-sizing: border-box;

      font-family: Arial, sans-serif;

    }

    body {

      background: #f7f7f7;

      color: #333;

      line-height: 1.6;

    }

    header {

      background: #009688;

      color: white;

      text-align: center;

      padding: 2rem 1rem;

      border-bottom-left-radius: 20px;

      border-bottom-right-radius: 20px;

    }

    header h1 {

      font-size: 2rem;

      margin-bottom: .3rem;

    }

    header p {

      font-size: 1.1rem;

      font-weight: 500;

    }

    section {

      background: white;

      margin: 1rem;

      padding: 1.5rem;

      border-radius: 15px;

      box-shadow: 0 4px 8px rgba(0,0,0,0.08);

    }

    section h2 {

      color: #009688;

      margin-bottom: 1rem;

      border-left: 4px solid #009688;

      padding-left: .5rem;

    }

    .certifications button {

      background: #009688;

      color: white;

      border: none;

      padding: .6rem 1rem;

      border-radius: 8px;

      cursor: pointer;

      font-weight: bold;

      margin-bottom: 1rem;

    }

    .cert-list {

      display: none;

    }

    .cert-item {

      background: #f1f1f1;

      margin: .5rem 0;

      padding: .8rem;

      border-radius: 8px;

    }

    footer {

      text-align: center;

      padding: 1rem;

      margin-top: 1rem;

      background: #222;

      color: white;

      border-top-left-radius: 20px;

      border-top-right-radius: 20px;

    }

  </style>

</head>

<body>

  <header>

    <h1>Sandhiya</h1>

    <p>B.Sc Information Technology Student</p>

  </header>

  <!-- About Me -->

  <section>

    <h2>About Me</h2>

    <p>

      Hello! I am Sandhiya, currently pursuing a Bachelor's degree in Information Technology. 

      I have completed certifications in programming and typewriting. 

      I am passionate about learning new technologies and building efficient solutions.

    </p>

  </section>

  <!-- Certifications -->

  <section class="certifications">

    <h2>Certifications</h2>

    <button onclick="toggleCerts()">Show/Hide Certifications</button>

    <div class="cert-list" id="certList">

      <div class="cert-item">C Programming</div>

      <div class="cert-item">C++ Programming</div>

      <div class="cert-item">Basic Python</div>

      <div class="cert-item">Typewriting (Completed)</div>

    </div>

  </section>

  <!-- Contact -->

  <section>

    <h2>Contact</h2>

    <p>Email: <a href="mailto:sandhiya.haribabu@gmail.com">sandhiya.haribabu@gmail.com</a></p>

    <p>Phone: <a href="tel:+919887976787">+91-9887976787</a></p>

    <p>Location: Tamil Nadu, India</p>

  </section>

  <footer>

    <p>© 2025 Sandhiya | Portfolio</p>

  </footer>

  <script>

    function toggleCerts() {

      const certList = document.getElementById('certList');

      if (certList.style.display === "block") {

        certList.style.display = "none";

      } else {

        certList.style.display = "block";

      }

    }

  </script>

</body>

</html>