export function Steps() {
  return (
    <>
      <section id="steps">
        <small>03 &nbsp; / &nbsp; Buying guide</small>
        <div className="split">
          <h2>
            Your home
            <br />
            in 4 steps
          </h2>
          <p>
            Scroll through the four steps or select a number to jump ahead. ↓
          </p>
        </div>
        <div className="journey">
          <div className="stage">
            <div className="views" aria-hidden="true">
              <div className="view v1">
                <img
                  src="assets/step1.webp"
                  alt="Timber chalet beside a gravel path among pines"
                />
              </div>
              <div className="view v2">
                <img
                  src="assets/step2.webp"
                  alt="Material samples and plans overlooking the mountains"
                />
              </div>
              <div className="view v3">
                <img
                  src="assets/step3.webp"
                  alt="Exposed timber roof trusses and terrace frame"
                />
              </div>
              <div className="view v4">
                <img
                  src="assets/step4.webp"
                  alt="House keys on a coffee table beside a lit fireplace"
                />
              </div>
            </div>
            <div className="rail">
              <button aria-label="Step 1, Discover your home">01</button>
              <button aria-label="Step 2, Choose your finishes">02</button>
              <button aria-label="Step 3, Follow the build">03</button>
              <button aria-label="Step 4, Welcome home">04</button>
            </div>
            <div className="line"></div>
          </div>
          <ol>
            <li>
              <small>01 / 04 &nbsp; · &nbsp; Visit</small>
              <div className="view v1">
                <img
                  src="assets/step1.webp"
                  alt="Timber chalet beside a gravel path among pines"
                />
              </div>
              <h3>Discover your home</h3>
              <p>
                Walk the grounds and compare the views from each terrace. Which
                one catches the morning sun?
              </p>
              <a href="#contact" aria-label="Ask about Visit">
                ↗
              </a>
            </li>
            <li>
              <small>02 / 04 &nbsp; · &nbsp; Design</small>
              <div className="view v2">
                <img
                  src="assets/step2.webp"
                  alt="Material samples and plans overlooking the mountains"
                />
              </div>
              <h3>Choose your finishes</h3>
              <p>
                Compare oak, stone and fabric samples in daylight. Mark your
                choices on the floor plan.
              </p>
              <a href="#contact" aria-label="Ask about Design">
                ↗
              </a>
            </li>
            <li>
              <small>03 / 04 &nbsp; · &nbsp; Construction</small>
              <div className="view v3">
                <img
                  src="assets/step3.webp"
                  alt="Exposed timber roof trusses and terrace frame"
                />
              </div>
              <h3>Follow the build</h3>
              <p>
                Review progress as the frame goes up. Check window positions and
                terrace access before the walls close.
              </p>
              <a href="#contact" aria-label="Ask about Construction">
                ↗
              </a>
            </li>
            <li>
              <small>04 / 04 &nbsp; · &nbsp; Handover</small>
              <div className="view v4">
                <img
                  src="assets/step4.webp"
                  alt="House keys on a coffee table beside a lit fireplace"
                />
              </div>
              <h3>Welcome home</h3>
              <p>
                Test the lights, doors and heating on your final walkthrough.
                Note any repairs before collecting your keys.
              </p>
              <a href="#contact" aria-label="Ask about Handover">
                ↗
              </a>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
