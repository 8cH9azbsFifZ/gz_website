[![pages-build-deployment](https://github.com/8cH9azbsFifZ/gz_website/actions/workflows/pages/pages-build-deployment/badge.svg)](https://github.com/8cH9azbsFifZ/gz_website/actions/workflows/pages/pages-build-deployment)

# Build
+ Rebuild
```
docker run --rm -it --volume="$PWD:/srv/jekyll" --volume="jekyll_bundle:/usr/local/bundle" --volume="jekyll_gems:/usr/gem" --env JEKYLL_ENV=production jekyll/jekyll jekyll build
```
+ Update
```
docker run --rm -it -p 4000:4000 --volume="$PWD:/srv/jekyll" --volume="jekyll_bundle:/usr/local/bundle" --volume="jekyll_gems:/usr/gem" --env JEKYLL_ENV=production jekyll/jekyll bundle update
```
+ Testing
```
docker run --rm -it -p 4000:4000 --volume="$PWD:/srv/jekyll" --volume="jekyll_bundle:/usr/local/bundle" --volume="jekyll_gems:/usr/gem" --env JEKYLL_ENV=production jekyll/jekyll jekyll serve
```

# Deploy
Build, then publish the result on the branch `gh-pages`:
```
JEKYLL_ENV=production bundle exec jekyll build
git worktree add ../gz_website-pages gh-pages
rsync -a --delete --exclude .git --exclude .nojekyll _site/ ../gz_website-pages/
git -C ../gz_website-pages add -A
git -C ../gz_website-pages commit -m "new deployment"
git -C ../gz_website-pages push
git worktree remove ../gz_website-pages
```

# TODO
- profile.jpg
- cover.jpg
- font css & ttf path
