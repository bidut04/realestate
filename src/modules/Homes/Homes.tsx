export function Homes({ choose }: { choose: (name: string) => void }) {
  return (
    <>
      <section id="homes">
        <small>01 &nbsp; / &nbsp; Residences</small>
        <h2>Choose your home.</h2>
        <div className="pair">
          <article>
            <div className="photo" aria-hidden="true">
              <i></i>
              <div className="curtain">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
            </div>
            <div>
              <h3>Vista Villa</h3>
              <p>
                A compact retreat for two, with full-height windows and a
                private terrace facing the trees.
              </p>
              <ul>
                <li>Open living space</li>
                <li>Mountain views</li>
                <li>Private bedroom</li>
                <li>Outdoor seating</li>
              </ul>
              <a
                className="pill"
                onClick={() => choose("Vista Villa")}
                href="#contact"
              >
                Price inquiry ↗
              </a>
            </div>
          </article>
          <article>
            <div className="photo" aria-hidden="true">
              <i></i>
              <div className="curtain">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
            </div>
            <div>
              <h3>Grand Chalet</h3>
              <p>
                Bring family and friends together around a long dining table.
                Separate bedrooms give everyone space to unwind.
              </p>
              <ul>
                <li>Family layout</li>
                <li>Panoramic lounge</li>
                <li>Private terrace</li>
                <li>Space for guests</li>
              </ul>
              <a
                onClick={() => choose("Grand Chalet")}
                className="pill"
                href="#contact"
              >
                Price inquiry ↗
              </a>
            </div>
          </article>
        </div>
        <p className="note">
          Illustrative photography. Request current views and floor plans for
          each home.
        </p>
      </section>
    </>
  );
}
