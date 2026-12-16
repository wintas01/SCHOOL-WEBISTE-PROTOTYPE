/* Article content for the static Crestfield website prototype. */
(() => {
  'use strict';
  const articles = {
    'vice-chancellor': {
      category: 'UNIVERSITY LEADERSHIP',
      title: "Crestfield's Second Substantive Vice-Chancellor Assumes Office",
      summary: "Professor Amelia Hart assumed office as the university's second substantive Vice-Chancellor after a formal handover ceremony.",
      byline: 'Media Office',
      date: 'August 26, 2026',
      image: 'assets/placeholder-portrait.svg',
      imageAlt: 'Professor Amelia Hart, Crestfield Vice-Chancellor',
      notice: 'Prototype article view: This summary follows the published release. Visit the original source for the official wording and full details.',
      source: '#',
      sections: [
        { heading: 'A leadership milestone', text: 'Professor Amelia Hart assumed office as Crestfield University’s second substantive Vice-Chancellor following a formal handover ceremony.' },
        { heading: 'Read the original release', text: 'For the university’s complete announcement and further details about the handover, consult the official release.' }
      ]
    },
    'post-utme': {
      category: 'ADMISSIONS',
      title: '2026/2027 Supplementary Post-UTME & Direct Entry Screening',
      summary: 'Crestfield announced registration for eligible UTME and Direct Entry candidates for the 2026/2027 supplementary screening exercise.',
      byline: 'Byline not listed in the official release',
      date: 'September 1, 2026',
      image: 'assets/placeholder-news-1.svg',
      imageAlt: 'Crestfield 2026/2027 Supplementary Post-UTME and Direct Entry Screening announcement',
      notice: 'Prototype article view: This summary follows the published release. Check the official source for eligibility, dates and current application instructions.',
      source: '#',
      sections: [
        { heading: 'Supplementary screening', text: 'Crestfield University announced registration for eligible UTME and Direct Entry applicants seeking consideration in the 2026/2027 supplementary screening exercise.' },
        { heading: 'Check the official announcement', text: 'Application requirements and deadlines can change. Applicants should use the official university release for complete instructions and current information.' }
      ]
    },
    'blended-learning': {
      category: 'ACADEMIC INNOVATION',
      title: 'Expanding the Future of Blended Learning at Crestfield',
      summary: 'The Directorate of General Studies delivered synchronized online classes across the Student Cinema and Senate Chambers.',
      byline: 'Byline not listed in the official release',
      date: 'January 20, 2026',
      image: 'assets/placeholder-news-2.svg',
      imageAlt: 'Crestfield students attending a blended learning lecture',
      notice: 'Prototype article view: This summary follows the published release. Visit the original source for the official wording and full details.',
      source: '#',
      sections: [
        { heading: 'Connecting learning spaces', text: 'Crestfield’s Directorate of General Studies delivered synchronized online classes across the Student Cinema and Senate Chambers as part of its blended-learning activity.' },
        { heading: 'Read the original release', text: 'The official university release has further context about this academic development.' }
      ]
    },
    'innovation-showcase': {
      category: 'SAMPLE STORY · ILLUSTRATIVE ONLY',
      title: 'Students Share Ideas for Local Community Solutions',
      summary: 'A sample university story about students exploring practical ideas for challenges in their communities.',
      byline: 'Illustrative prototype content',
      date: 'Sample content · no publication date',
      image: 'assets/placeholder-campus.svg',
      imageAlt: 'Crestfield campus, used to illustrate a sample university news story',
      notice: 'This is fabricated sample content created to demonstrate the article-page design. It does not describe a real Crestfield activity or announcement.',
      sections: [
        { heading: 'Ideas grounded in community needs', text: 'In this illustrative story, student teams discuss ways to apply their studies to everyday challenges in nearby communities. The sample showcases how a future university news article might introduce a project and the people behind it.' },
        { heading: 'From discussion to action', text: 'The fictional showcase invites teams to outline the problem they hope to address, the people who could benefit and the next steps they would take to develop their idea. These details are part of the prototype only, not a confirmed programme.' }
      ]
    },
    'community-forum': {
      category: 'SAMPLE EVENT · ILLUSTRATIVE ONLY',
      title: 'Crestfield Ideas, Innovation & Community Service Forum',
      summary: 'A sample event concept bringing students and the wider community together to discuss ideas for local impact.',
      byline: 'Illustrative prototype content',
      date: 'Sample date: November 12, 2026',
      image: 'assets/placeholder-campus.svg',
      imageAlt: 'Crestfield campus, used to illustrate a sample university event',
      notice: 'This is a fabricated event concept for the website prototype, not an announced Crestfield event. The date, venue and programme are not confirmed; do not use it to make plans.',
      sections: [
        { heading: 'About this sample event', text: 'The proposed forum is a fictional example of an event detail page. Its imagined focus is on sharing ideas, discussing innovation and exploring ways university knowledge can contribute to community service.' },
        { heading: 'Draft programme', text: 'A real programme could include a welcome, short talks, student presentations and an open discussion. No speakers, activities, registration details or schedule have been confirmed for this sample.' },
        { heading: 'Date and venue', text: 'The sample date shown on the Events page is November 12, 2026. The venue is to be confirmed. This date and all other event details are illustrative only.' }
      ],
      contact: true
    }
  };

  const article = articles[new URLSearchParams(window.location.search).get('story')];
  const articleElement = document.querySelector('#news-article');
  const errorElement = document.querySelector('#article-error');
  if (!article) {
    errorElement.hidden = false;
    return;
  }

  document.title = `${article.title} | Crestfield`;
  document.querySelector('meta[name="description"]').content = article.summary;
  document.querySelector('#article-category').textContent = article.category;
  document.querySelector('#article-title').textContent = article.title;
  document.querySelector('#article-summary').textContent = article.summary;
  document.querySelector('#article-byline').textContent = article.byline;
  document.querySelector('#article-date').textContent = article.date;
  document.querySelector('#article-notice').textContent = article.notice;

  const image = document.querySelector('#article-image');
  image.src = article.image;
  image.alt = article.imageAlt;

  const body = document.querySelector('#article-body');
  article.sections.forEach(section => {
    const heading = document.createElement('h2');
    heading.textContent = section.heading;
    const paragraph = document.createElement('p');
    paragraph.textContent = section.text;
    body.append(heading, paragraph);
  });

  const source = document.querySelector('#article-source');
  if (article.source) {
    const link = document.createElement('a');
    link.className = 'button button-primary';
    link.href = article.source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Read the official university release';
    source.append(link);
  } else if (article.contact) {
    const link = document.createElement('a');
    link.className = 'button button-primary';
    link.href = 'contact.html';
    link.textContent = 'Contact the university to verify event notices';
    source.append(link);
  }

  articleElement.hidden = false;
})();
