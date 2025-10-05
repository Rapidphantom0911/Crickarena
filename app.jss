// Simulated Data Fetch - Replace with real APIs if needed

document.addEventListener("DOMContentLoaded", () => {
  // LIVE SCORES
  document.getElementById('liveScores').innerHTML = `
    <strong>India vs Australia</strong> | 3rd ODI | Mumbai<br>
    IND: 245/6 (44.2)<br>
    AUS: 241/10 (48.4)<br>
    <small>IND need 1 run in 34 balls</small>
  `;

  // NEWS
  document.getElementById('newsList').innerHTML = `
    <article>
      <h3>Virat Kohli breaks record in last match!</h3>
      <p>The Indian skipper stuns with a scintillating 150 as India chases down a mammoth total at Wankhede.</p>
    </article>
    <article>
      <h3>2025 World Cup Fixtures Announced</h3>
      <p>ICC releases schedule with blockbuster opening between India and England.</p>
    </article>
  `;

  // BLOGS
  document.getElementById('blogList').innerHTML = `
    <article>
      <h4>“Lessons from a Gully Cricket Champion”</h4>
      <p>Guest post by Raj, the local legend on why street cricket matters.</p>
    </article>
  `;
});
