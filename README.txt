ANGEL & JOEL HAIR FAMILY TIMELINE
Beginner guide

WHAT'S INSIDE
- index.html: the home page with a card for each person
- person.html: the shared layout used by each person's page
- styles.css: colors, layout, and mobile-friendly design
- app.js: the small script that places the people and memories on the pages
- family-data.js: the one file you edit to change bios and add photos or videos
- assets/portraits: sample portrait illustrations
- assets/placeholders: sample memory illustrations
- assets/photos: put your own scanned photos here

OPEN IT ON YOUR COMPUTER
1. Download the ZIP file and extract/unzip it. Do not try to open the website while it is still inside the ZIP.
2. Open the new folder called family-timeline.
3. Double-click index.html. It should open in your browser.
4. Click a person's card to see their page. Click a sample photo to enlarge it.
5. YouTube videos need an internet connection. Photos and the rest of the site work offline.

ADD A REAL PHOTO (NO CODING SOFTWARE NEEDED)
1. Put the photo file in family-timeline/assets/photos. Use a simple filename, such as joel-picnic-1988.jpg. Keep a copy of your original photo somewhere safe.
2. Open family-data.js in a plain text editor, such as Notepad on Windows or TextEdit on Mac. In TextEdit, choose Format > Make Plain Text first.
3. Find the memories list near the bottom. Copy one whole sample line that starts with { person: and ends with }, then paste it on a new line before the closing ];
4. Edit the copied line. Example:
   { person: "joel-hair", year: 1988, type: "photo", src: "assets/photos/joel-picnic-1988.jpg", caption: "Joel at a family picnic, summer 1988." },
5. Save family-data.js, then refresh the website in your browser.

The person IDs are:
joel-hair
angela-rebecca-ulrich-hair
rachel-kaylee-hair-messer
lindsey-rebecca-hair-anderson
joshua-david-hair
alexa-mary-hair
family-group-pictures

The home page also has a Family Group Pictures album. To add a group photo, use person: "family-group-pictures" in its memory line.

Replace a sample memory by editing or deleting its line. Replace each person's sample biography by changing the bio text in the people list. To replace a portrait, put the new image in assets/photos and change that person's portrait path in the people list. Keep file names and paths exact, including capital letters.

ADD A YOUTUBE VIDEO
1. Open the video on YouTube and copy its ID from the URL. In https://www.youtube.com/watch?v=AbCdEf12345, the ID is AbCdEf12345.
2. Add one line to the memories list, replacing the example ID and text:
   { person: "joel-hair", year: 1995, type: "video", youtubeId: "AbCdEf12345", caption: "Joel tells the story of ..." },
3. Save and refresh. The page uses YouTube's privacy-enhanced embed address, but YouTube still receives a request when the video loads. Anyone who can see the site can watch an embedded public or unlisted video.

PUT IT ONLINE FOR FREE WITH GITHUB PAGES
This is optional. GitHub's free plan requires a public repository for GitHub Pages. That means both the website and its files/photos are available on the public internet. Do not use this option for private family photos or details unless you are comfortable with anyone viewing and copying them.

1. Create or sign in to a GitHub account at https://github.com.
2. Create a new repository. Give it a simple name, such as hair-family-timeline. Choose Public only if you accept that the archive is public.
3. Open the new repository and choose Add file > Upload files.
4. Extract the ZIP first. Upload the contents inside the family-timeline folder (index.html, person.html, styles.css, app.js, family-data.js, README.txt, and the assets folder). Keep the folders in place.
5. Commit the uploaded files.
6. In the repository, open Settings > Pages. Under Build and deployment, choose Deploy from a branch. Choose the main branch and /(root), then Save.
7. Wait a few minutes. The Pages screen will show the published link. Open that link and test a person page and a photo.
8. To update it later, make changes on your computer and upload/commit the updated files to the same repository. Changes to the website will be public after publishing.

GitHub's official setup instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

PRIVACY AND PASSWORD NOTES
This website has no password screen. A password saved in website code can be found or bypassed, so it would not safely protect family photos. A real access-controlled site needs a hosting service that supports sign-in or private access. GitHub Pages sites are public on the internet; a hard-to-guess link is not a privacy control.

Before putting family photos online:
- Ask living relatives before posting photos, stories, names, or videos about them, especially children.
- Avoid birth dates, addresses, schools, phone numbers, and other identifying or sensitive details.
- Remember that visitors can save, screenshot, copy, or share public images. Removing a photo later cannot guarantee every copy disappears.
- Review each photo for addresses, school names, documents, or location information in the background.
- Keep original scans and a backup copy separate from the website.
- If you want a family-only audience, use a service that requires each invited person to sign in, and check its sharing settings. Do not rely on this site's source code to restrict access.

For family history class, keep a simple work log as you scan, organize, write, and build. The handout asks for 6-8 hours total and a written project summary and reflection in addition to the digital archive.
