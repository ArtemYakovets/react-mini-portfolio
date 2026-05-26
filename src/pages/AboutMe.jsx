import "./Pages.css";

function AboutMe() {

  return (

    <div className="page">

      <h1>Про мене</h1>

      <p>

        Мене звати Артем Яковець.
        Я студент групи КН24002б.

      </p>

      <p>

        Вивчаю HTML, CSS, JavaScript та React.
        Цікавлюсь веб-розробкою та сучасними технологіями.

      </p>

      <h2>Мої проєкти</h2>

      <div className="projects">

        <div className="project">

          <h3>HTML + CSS</h3>

          <a href="https://github.com/">
            HTML Project
          </a>

        </div>

        <div className="project">

          <h3>JavaScript</h3>

          <a href="https://github.com/">
            JS Gallery
          </a>

        </div>

        <div className="project">

          <h3>React</h3>

          <a href="https://github.com/">
            React Gallery
          </a>

        </div>

      </div>

    </div>

  );
}

export default AboutMe;