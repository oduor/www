import Sidebar from '../sidebar.jsx'

export const data = {
  layout: 'layouts/html.jsx',
  templateClass: 'note',
}

export default async function ({
  page,
  content,
  slots,
  collections,
  blogroll,
  mobile,
  templateClass
}) {
  return (
    <div class='Wrapper'>
      <header class='Wrapper__header'>
        <div>
          <h1 class='SiteHeader'>
            <a href="/">
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                Batian Peak
                <sup style={{ color: '#F44485', marginLeft: '2px', top: '-0.5em', position: 'relative' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="18 15 12 9 6 15"></polyline>
                  </svg>
                </sup>
              </span>
            </a>
          </h1>

          <time dateTime={this.htmlDateString(page.date)}>{this.readableDate(page.date)}</time>
        </div>

        <aside class='Sidebar Sidebar--mobile'>
          <Sidebar mobile collections={collections} blogroll={blogroll} />
        </aside>
      </header >

      {templateClass === 'home' && (
        <section class='CompanyIntro'>
          <p class='CompanyIntro__tagline'>Reprogramming the Real Economy to be Intelligently Resilient</p>
          <p class='SubIntro_text'>Intelligence for critical tradecraft, from within critical trandecraft</p>


          <br />

          <details class='CompanyIntro__more'>
            <summary>Read more about us...</summary>
            <div>
              <p>Coming soon...</p>
              
            </div>
          </details>
        </section>
      )}

      <main class='Wrapper__main'>
        {slots.header && (
          <header class='prose' id='header'>
            {slots.header}
          </header>
        )}

        <div class="Content">
          {{ html: content }}
        </div>
      </main>

      <aside class='Sidebar Sidebar--desktop'>
        <Sidebar collections={collections} blogroll={blogroll} />
      </aside>
    </div >
  )
}
