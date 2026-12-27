# Xuechao Wang academic website

This bilingual website is deployed using GitHub Pages from the `master` branch. The English home page is `/` and the Chinese home page is `/zh/`. Navigation links jump to sections of each homepage; older CV, teaching, research and publication routes redirect to the corresponding new section. Prior files and Git history are retained for compatibility.

## Maintain content

- `_data/academic_v2.yml`: biography, profile links, projects, publications, news, awards and patents. Edit bilingual content here. The career, education, projects, awards and patents records are retained but not currently displayed.
- `files/CV_Xuechao_Wang.pdf`: current English CV; replace this PDF and keep its path to update the CV link and default download filename in both languages. Also replace the compatibility copy at `files/xuechao_cv_en.pdf` with the same PDF so existing links stay current.
- `images/`: the profile portrait, paper thumbnails, and the retained (currently unused) SHMTU XC Lab logo. Set a publication's `image` to its relative path, such as `/images/publications/example.webp`.
- `selected: true` displays a publication on the homepage. The All publications link points to Google Scholar.
- `_config.yml`: the GitHub Pages URL, repository and legacy author settings.

## Layout and deployment

- `_layouts/academic_v2.html`: Jekyll homepage and readable no-JavaScript fallback.
- `assets/css/academic-v2.css`: responsive desktop and mobile styles.
- `assets/js/academic-v2.js`: section rendering, language switches and news expansion. Previously used project, award and patent renderers are retained for future reactivation.
- `_layouts/academic_redirect.html`: redirects for old page URLs.

No new JavaScript dependencies are required. When editing locally, test with the repository's existing Jekyll/GitHub Pages dependencies (`bundle exec jekyll build`) and check both language versions and section navigation. Commit reviewed changes to `master`; GitHub Pages builds automatically.
