import { useState } from "react";
export function Footer({
  home,
  choose,
}: {
  home: string;
  choose: (name: string) => void;
}) {
  const [draft, setDraft] = useState("");
  return (
    <>
      <footer id="contact">
        <small>05 &nbsp; / &nbsp; Private viewings</small>
        <div className="split">
          <div>
            <h2>Plan your visit.</h2>
            <p>Carpathians, Ukraine</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDraft(
                Array.from(
                  new FormData(e.currentTarget),
                  ([key, value]) => key + " — " + value,
                ).join("\n"),
              );
            }}
          >
            <p>Preview your inquiry here. Nothing is sent.</p>
            <input required placeholder="Name" aria-label="Name" name="name" />
            <input
              type="tel"
              required
              placeholder="Phone"
              aria-label="Phone"
              name="phone"
            />
            <input
              required
              type="email"
              placeholder="Email"
              aria-label="Email"
              name="email"
            />
            <select
              value={home}
              onChange={(e) => choose(e.target.value)}
              name="home"
              aria-label="Cottage"
            >
              <option>Both cottages</option>
              <option>Vista Villa</option>
              <option>Grand Chalet</option>
            </select>
            <button className="pill">Prepare draft ↓</button>
            <output>
              {draft && (
                <>
                  Demo only. No message has been sent.
                  <pre
                    style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}
                  >
                    {draft}
                  </pre>
                </>
              )}
            </output>
          </form>
        </div>
        <details id="design">
          <summary>Behind the design</summary>
          <p>
            Oasis Village is a private residential space in the Carpathians. The
            website brings the architecture, quiet surroundings and outdoor life
            into focus.
          </p>
          <div className="split">
            <div>
              <div className="brief">
                Task
                <p>
                  Show how each home works for everyday living and occasional
                  stays.
                </p>
              </div>
              <div className="brief">
                Solution
                <p>
                  Pair the views with side-by-side comparisons and a four-step
                  guide to buying.
                </p>
              </div>
            </div>
          </div>
          <div className="split process">
            <ol>
              <li>
                <h3>UX research</h3>Identify what buyers want to know before
                they visit.
              </li>
              <li>
                <h3>Target audience</h3>Consider permanent residents and
                second-home owners.
              </li>
              <li>
                <h3>Wireframing</h3>Connect home selection, viewing and inquiry.
              </li>
              <li>
                <h3>UI design</h3>Give the landscape room and highlight actions
                in forest green.
              </li>
            </ol>
          </div>
        </details>
        <div className="base">
          <a href="mailto:visits@example.com">visits@example.com</a>
          <a href="https://maps.google.com/?q=Ukrainian+Carpathians">Map ↗</a>
          <a href="#home">Back to top ↑</a>
        </div>
        <div className="closing">
          <div className="land">
            <img src="assets/hillside.webp" alt="" width="1817" height="866" />
          </div>
          <h2 className="thanks">
            <span>
              <span>Thank you</span>
            </span>{" "}
            <span>
              <span>for watching!</span>
            </span>
          </h2>
          <p className="comment">
            Please like and comment <br />
            if you enjoyed the project
          </p>
          <p className="invitation">
            Your business deserves a website
            <br />
            that works. Let’s build it together.
          </p>
          <div className="credits">
            <span>Designed by Igor Luchak</span>
            <span>
              UI/UX
              <br />
              Landing page
            </span>
            <span>Private residential estate</span>
            <span>2025©</span>
          </div>
        </div>
      </footer>
    </>
  );
}
