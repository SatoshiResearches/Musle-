MUSCLE Chromebook loader fix - deployment files

Upload and overwrite these files in the website's publish directory (the same folder as the existing index.html):
- index.html
- sw.js
- manifest.json and all icon files (unchanged from the previous bundle)

The index.html is already encrypted with the existing password. No manual encryption is needed.
The Service Worker cache has been bumped to muscle-v6-chromebook-loader-fix.

The loader keeps its full 1.5-second intro on devices with reduced-motion enabled, using a subtle fade rather than a skipped animation. The mascot decode wait is bounded, first paint is allowed before motion begins, and a failsafe removes the overlay if animationend is not fired.
