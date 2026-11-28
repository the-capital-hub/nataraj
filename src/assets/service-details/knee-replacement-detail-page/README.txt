KNEE REPLACEMENT AND ALL TREATMENT DETAIL PAGES

1. Copy the folder src/Pages/ServiceDetails into your React project.
2. Install dependencies if they are not already installed:
   npm install framer-motion lucide-react react-router-dom
3. Add the following import and route inside your existing Routes:

   import ServiceDetail from "./Pages/ServiceDetails/ServiceDetail";

   <Route path="/services/:slug" element={<ServiceDetail />} />

4. Use these detail URLs:
   /services/knee-replacement
   /services/shoulder-replacement
   /services/knee-arthroscopy
   /services/shoulder-arthroscopy
   /services/sports-injury-treatment
   /services/fracture-management
   /services/ligament-reconstruction
   /services/joint-preservation

5. Add your approved images in:
   public/images/service-details/

   Image filenames used by the page are listed in serviceDetailsData.js.
   If you have not added an image yet, the image area may show a broken image.
   Use the approved mockup assets and rename them to match the paths in the data file.

IMPORTANT:
- The header links use common example routes. Change them to match your existing App.jsx routes.
- The content is draft website copy. Have the doctor verify all medical wording before publishing.
- No recovery duration, surgery duration or guaranteed outcome is stated as a fact.
- The page uses the approved blue and green brand palette and responsive styling.


IMAGE ASSETS INCLUDED
All 24 image files are included under public/images/service-details/. They are named to match serviceDetailsData.js.
