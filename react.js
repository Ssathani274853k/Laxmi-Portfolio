/* GENERAL SETTINGS */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'Poppins', sans-serif;
    background: #0b0b16;
    color: white;
}

:root {
    --main-color: #a970ff;
    --background: #0b0b16;
    --card-color: #171729;
}


/* NAVBAR */

header {
    width: 100%;
    position: fixed;
    top: 0;
    z-index: 1000;
    background: rgba(11, 11, 22, 0.95);
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 9%;
}

.logo {
    font-size: 28px;
}

.logo span {
    color: var(--main-color);
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 25px;
}

.nav-links a {
    color: white;
    text-decoration: none;
    font-size: 14px;
    transition: 0.3s;
}

.nav-links a:hover {
    color: var(--main-color);
}

.menu-btn {
    display: none;
    font-size: 25px;
    cursor: pointer;
}


/* HOME SECTION */

.home {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 120px 10% 60px;
    background: radial-gradient(circle at center, #21143b 0%, #0b0b16 65%);
}

.home-content {
    max-width: 800px;
}

.welcome {
    color: var(--main-color);
    letter-spacing: 4px;
    font-size: 14px;
    margin-bottom: 25px;
}

.home h1 {
    font-size: 55px;
    margin-bottom: 15px;
}

.home h1 span {
    color: var(--main-color);
}

.home h2 {
    font-size: 28px;
    margin-bottom: 25px;
}

.home h2 span {
    color: var(--main-color);
}

.intro {
    color: #bcbccd;
    line-height: 1.9;
    margin-bottom: 35px;
    font-size: 16px;
}

.home-buttons {
    display: flex;
    justify-content: center;
    gap: 20px;
    flex-wrap: wrap;
}

.btn {
    display: inline-block;
    padding: 13px 30px;
    border: none;
    border-radius: 30px;
    background: var(--main-color);
    color: white;
    text-decoration: none;
    cursor: pointer;
    font-family: inherit;
    transition: 0.3s;
}

.btn:hover {
    transform: translateY(-5px);
    box-shadow: 0 0 20px var(--main-color);
}

.secondary {
    background: transparent;
    border: 2px solid var(--main-color);
}

.social-links {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 40px;
}

.social-links a {
    color: var(--main-color);
    text-decoration: none;
}

.social-links a:hover {
    color: white;
}


/* COMMON SECTIONS */

.section {
    padding: 100px 10%;
}

.section-title {
    text-align: center;
    font-size: 36px;
    margin-bottom: 15px;
}

.section-title span {
    color: var(--main-color);
}

.section-subtitle {
    text-align: center;
    color: #bcbccd;
    margin-bottom: 45px;
}


/* ABOUT SECTION */

.about {
    background: #111121;
}

.about-container {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 50px;
    align-items: center;
    margin-top: 50px;
}

.about-text h3 {
    color: var(--main-color);
    font-size: 25px;
    margin-bottom: 20px;
}

.about-text p {
    color: #bcbccd;
    line-height: 1.9;
    margin-bottom: 20px;
}

.about-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.detail-card {
    background: var(--card-color);
    padding: 25px 15px;
    border-radius: 15px;
    border-bottom: 3px solid var(--main-color);
    transition: 0.3s;
}

.detail-card:hover {
    transform: translateY(-8px);
}

.detail-card h3 {
    color: var(--main-color);
    font-size: 16px;
    margin-bottom: 10px;
}

.detail-card p {
    font-size: 13px;
    color: #ccc;
}


/* SKILLS SECTION */

.skills-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
    margin-top: 50px;
}

.skill-card {
    background: var(--card-color);
    padding: 30px;
    border-radius: 15px;
    transition: 0.3s;
    border: 1px solid transparent;
}

.skill-card:hover {
    transform: translateY(-10px);
    border-color: var(--main-color);
}

.skill-card h3 {
    color: var(--main-color);
    margin-bottom: 20px;
    font-size: 18px;
}

.skill-card p {
    color: #ccc;
    padding: 8px 0;
}


/* EDUCATION SECTION */

.education {
    background: #111121;
}

.timeline {
    max-width: 800px;
    margin: 50px auto 0;
}

.timeline-card {
    background: var(--card-color);
    padding: 30px;
    margin-bottom: 25px;
    border-left: 4px solid var(--main-color);
    border-radius: 10px;
    transition: 0.3s;
}

.timeline-card:hover {
    transform: translateX(10px);
}

.timeline-card span {
    color: var(--main-color);
    font-weight: 600;
}

.timeline-card h3 {
    margin: 12px 0;
}

.timeline-card p {
    color: #bbb;
    margin: 7px 0;
}

.status {
    color: var(--main-color) !important;
}


/* CERTIFICATES SECTION */

.certificate-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    margin-top: 50px;
}

.certificate-card {
    background: var(--card-color);
    padding: 35px;
    text-align: center;
    border-radius: 15px;
    transition: 0.3s;
}

.certificate-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 0 20px rgba(169, 112, 255, 0.2);
}

.certificate-icon {
    font-size: 40px;
    margin-bottom: 15px;
}

.certificate-card h3 {
    color: var(--main-color);
    margin-bottom: 10px;
}

.certificate-card p {
    color: #bbb;
}


/* INTERESTS SECTION */

.interests {
    background: #111121;
}

.interest-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    margin-top: 40px;
}

.interest-card {
    background: var(--card-color);
    padding: 35px;
    text-align: center;
    border-radius: 15px;
    transition: 0.3s;
}

.interest-card:hover {
    transform: scale(1.04);
}

.interest-card h3 {
    color: var(--main-color);
    margin-bottom: 15px;
}

.interest-card p {
    color: #bbb;
}


/* CONTACT SECTION */

.contact-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 50px;
    margin-top: 50px;
}

.contact-info h3 {
    font-size: 25px;
    color: var(--main-color);
    margin-bottom: 25px;
}

.contact-info p {
    color: #ccc;
    margin-bottom: 25px;
}

form {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

input, textarea {
    width: 100%;
    padding: 15px;
    background: var(--card-color);
    border: 1px solid #33334d;
    outline: none;
    color: white;
    border-radius: 10px;
    font-family: inherit;
}

textarea {
    height: 150px;
    resize: none;
}

input:focus, textarea:focus {
    border-color: var(--main-color);
}


/* FOOTER */

footer {
    background: #111121;
    text-align: center;
    padding: 35px 15px;
}

footer h3 {
    color: var(--main-color);
    font-size: 25px;
    margin-bottom: 10px;
}

footer p {
    color: #bbb;
    margin: 10px 0;
}

footer a {
    display: inline-block;
    color: var(--main-color);
    margin-top: 15px;
    text-decoration: none;
}


/* RESPONSIVE DESIGN */

@media (max-width: 900px) {

    .navbar {
        padding: 20px 5%;
    }

    .home h1 {
        font-size: 42px;
    }

    .skills-container {
        grid-template-columns: repeat(2, 1fr);
    }

}

@media (max-width: 650px) {

    .menu-btn {
        display: block;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 75px;
        right: 0;
        width: 100%;
        background: #171729;
        flex-direction: column;
        text-align: center;
        padding: 25px;
        gap: 20px;
    }

    .nav-links.active {
        display: flex;
    }

    .home {
        padding: 120px 6% 60px;
    }

    .home h1 {
        font-size: 34px;
    }

    .home h2 {
        font-size: 21px;
    }

    .intro {
        font-size: 14px;
    }

    .about-container {
        grid-template-columns: 1fr;
    }

    .skills-container {
        grid-template-columns: 1fr;
    }

    .certificate-container {
        grid-template-columns: 1fr;
    }

    .interest-container {
        grid-template-columns: 1fr;
    }

    .contact-container {
        grid-template-columns: 1fr;
    }

    .section {
        padding: 80px 6%;
    }

    .section-title {
        font-size: 30px;
    }

    .social-links {
        gap: 18px;
        flex-wrap: wrap;
    }

}