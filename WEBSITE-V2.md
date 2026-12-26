# Website v2: maintenance and review

This redesign keeps Jekyll and the existing GitHub Pages deployment. The English home page is at / and Chinese home page at /zh/. Each language has Research, Publications, Teaching and CV routes. No deployment settings or master branch are changed by creating the development branch.

## Edit common content

- _data/academic_v2.yml: bilingual biography, profile links, publications, research areas, projects, news, education, teaching and awards.
- For a publication thumbnail, add an image to images/ and set that record's image field to its path, e.g. /images/example.png. Leave it empty until an authentic research figure is provided.
- Mark representative papers with selected: true. The homepage uses selected records; the Publications page groups all records by type.
- Add paper, arxiv, code, project, doi as applicable. The citation disclosure generates a minimal BibTeX entry from the existing metadata.
- Add a confirmed institutional email in links with a mailto: URL.
- Update the profile photo and photo_alt once a suitable portrait is supplied.

## Design

_layouts/academic_v2.html, assets/css/academic-v2.css and assets/js/academic-v2.js define the responsive layout and bilingual navigation. No new JavaScript dependencies are needed. The older publication and other collections are retained to preserve existing files and URLs. Primary navigation uses the new data-backed pages.

## Before launch

Confirm the English job title, current institutional email, complete CV and updated teaching information; supply an official portrait and research thumbnails. Review the paper bibliography (especially chapters and exact citation details). Do not publish unpublished findings or private manuscript material. The current layout is a development draft.

Test Jekyll's build (`bundle exec jekyll build`) in an environment with Ruby and the repository's Gemfile dependencies. Verify every route on desktop and mobile, then review and merge only after approval.
