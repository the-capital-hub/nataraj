# Dr. Nataraj H.M. Blogs page

Contains:
- Blogs.jsx
- Blogs.css
- blogArticles.js (71 unique articles extracted from the uploaded HTML)

## Integration
1. Copy this folder into `src/Pages/Blogs/`.
2. Ensure `Navbar` and `Footer` imports in `Blogs.jsx` match your existing component paths.
3. Add route: `<Route path="/blogs" element={<Blogs />} />`
4. Add a Navbar link to `/blogs`.
5. The article images and article links use the original absolute URLs extracted from the supplied HTML.
6. Featured article is the first article in the supplied HTML. Search and category filters work client side; “Explore More Articles” reveals 9 more at a time.

The source HTML supplied 71 unique article links. Dates, titles, descriptions, image URLs and article URLs are extracted from that source. Categories are assigned locally for the filter UI.
