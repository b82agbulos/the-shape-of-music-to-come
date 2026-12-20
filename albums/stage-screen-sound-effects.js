/* Stage & Screen › Sound Effects
   ------------------------------
   One line per album. Copy the blank line, fill in the quotes, and keep
   the comma at the end. The blank line itself is ignored.

     artist    "Metallica"
     album     "Master of Puppets"
     released  "1986"  or  "1986-03-03"     (used by the release-date sorts)
     spotify   the album's Spotify link      (Play opens it, and its cover is used)

   Optional extras, added inside the { } with a comma before each:
     pick: true                    Staff Pick in this room
     note: "..."                   handwritten card under a Staff Pick
     type: "EP"                    small badge on the cover
     cover: "some-file.jpg"        use this image from images/covers/ instead (see below)
     link: "https://..."           Play opens this instead, for albums not on Spotify
     sortAs: "Dylan, Bob"          file it under a different name

   Covers come from Spotify by themselves. For an album that isn't on Spotify
   (or to use a different picture), save the image in images/covers/ named
   exactly  Artist - Album.jpg  (or .png), e.g.
   images/covers/Chuck Berry - Chuck Berry's Golden Decade.jpg
   Leave out characters Windows won't allow in file names ( \ / : * ? " < > | ).
   A cover: "..." on the line beats everything; a saved Artist - Album file is
   used when there's no Spotify cover; Melodic Mosaic's cover after that.
*/

shelf([

  { artist: "Mike Harding", album: "BBC Sound Effects No. 13 - Death & Horror", released: "1977", spotify: "", cover: "https://i.discogs.com/kYHFVJjj6sjD73CU-JeyyuD6WoQ1F9YDycPkMXZd-AI/rs:fit/g:sm/q:90/h:600/w:594/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEwOTE3/NjUtMTI5OTE1OTE4/Mi5qcGVn.jpeg", pick: true },
  { artist: "Mike Harding", album: "Even More Death And Horror", released: "1982", spotify: "", cover: "https://i.discogs.com/NEklgzcjQ6XyzBVwpUVg2OOrs20ELiAHxjXvYQ2GepQ/rs:fit/g:sm/q:90/h:550/w:549/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE0ODY3/NTQtMTI4ODg5MDEx/Ny5qcGVn.jpeg", pick: true },

  { artist: "", album: "", released: "", spotify: "" },

]);
