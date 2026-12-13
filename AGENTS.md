# Architecture rules

- Keep score-evidence derivation in a browser-safe shared module and render it through one reusable evidence view; this keeps provenance consistent without changing stored scores.
- Keep organization lookup browser-safe and limited to stored name/website matches; this prevents a lookup from implying an external crawl or manufacturing a score.