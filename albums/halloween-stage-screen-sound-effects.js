/* Halloween › Stage & Screen › Sound Effects
   ------------------------------------------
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

  { artist: "D", album: "Halloween", released: "1969", spotify: "", cover: "https://i1.sndcdn.com/artworks-000093245274-ijsgcl-t500x500.jpg" },
  { artist: "Disneyland", album: "Chilling, Thrilling Sounds of the Haunted House", released: "1964", spotify: "", cover: "https://m.media-amazon.com/images/I/91dV7K0oPRL.jpg", pick: true },
  { artist: "Gayle House", album: "The Haunting", released: "1971", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFWZsJyfettrujS6EwXmctundzYEt2Hxbfi424dntZEQ&s=10" },
  { artist: "Haunted House Music Co.", album: "Haunted House", released: "1985", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX8HE4HiBB1C0Bi4srfJqh498C8xaT-ob3CkEA_DoyVZQiAXMsnhPRyNWK&s=10" },
  { artist: "Haunted House Music Co.", album: "Night In A Graveyard", released: "1985", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8BIVUpdjOdpc3KqFvebp9XgYv4GfYoinf2odCEcAy_5PkCWIPUpCQ8uc&s=10" },
  { artist: "HRB Music Company", album: "Horror Sounds of Terror - Terror 61 Sounds of Horror", released: "1979", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhmKrDcMNcV78-CvPpgwHFZnmKujRoQFJc4rpAlrWWzv_rZVVrBn5yctQ&s=10" },
  { artist: "J. Robert Elliot", album: "Halloween Horrors: The Sounds Of Halloween (And Other Useful Effects)", released: "1977", spotify: "" },
  { artist: "Jane Gipps and Ralph Harding", album: "Halloween Sound Effects: Music and Effects Of A Terrifying Nature", released: "1982", spotify: "", cover: "https://i.discogs.com/HCCKUE4Gz9V2KChA47UHugd3pCq7dmNGSiwslNDrNjQ/rs:fit/g:sm/q:90/h:600/w:592/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMwMjEx/NzItMTYwNDIwOTQw/Ni01MTI4LmpwZWc.jpeg" },
  { artist: "Johnson Smith Novelty Company", album: "Horror Record", released: "1973", spotify: "", cover: "https://i.discogs.com/JN1BM16f_D-m64DEGoiEOub9MX1rlXSg9b0JcheLaPw/rs:fit/g:sm/q:90/h:600/w:587/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIyMDE2/MDE0LTE2NDQwODI3/MTUtMTk1Mi5qcGVn.jpeg" },
  { artist: "MP-TV Services Inc", album: "Spook Stuff For Hallowe'en", released: "1960", spotify: "", cover: "https://i.discogs.com/88avh3L2Qdr_sMc4Ne5jGFMf3soFKss_CmHJLFgpAJo/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEwNTcx/NzUtMTE4ODcxMDYw/My5qcGVn.jpeg" },
  { artist: "Peter Waldron, Gershon Kingsley", album: "Ghostly Sounds", released: "1973", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbzI69J_12Ipd-YTI1EpNkJ07PCT9TwPuLHGyB8DYPQIbh56tPA_mTfSx7&s=10", pick: true },
  { artist: "Pickwick", album: "Sounds To Make You Shiver!", released: "1975", spotify: "", cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjd_7CSzkmCJv7f2ynPeYwlNrmXW4BJMvbHitiUsg3ZMCu1nV8-b_RzeP8CxQYmfT5taeSiopQe2xcnepL-vPnkRHZHdwsUM9LIMj_lqW28OnmULR7Ih5_aqD1bKBvl___xF1mOFEcfovCR/s400/Cover.jpg", pick: true },
  { artist: "Power Records", album: "Ghostly Sounds", released: "1974", spotify: "", cover: "https://i.discogs.com/szQsvGKxnXbNYkE017JsIKBbR6KzWywRXTrQh0Dt1XY/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEwNTc3/NzItMTMyNzAxNTky/Ni5qcGVn.jpeg" },
  { artist: "Sounds Records", album: "Hallowe'en Spooky Sounds", released: "1962", spotify: "", cover: "https://i.discogs.com/mFLXxwvaWf9iY0MzG3bPTF2uGmqWasDIZQ95AIH2z8s/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTQxMDQ0/MDQtMTM1NTUwMzM5/OC00MjMwLmpwZWc.jpeg" },
  { artist: "Sounds Records", album: "Spooky Sound Effects", released: "1961", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM8F7IkPVeW-T26iXVicvbU0aqff6bbv1dDMC212QIhVOdaWnHUld0jkQ-&s=10" },
  { artist: "The Kid Stuff Repertory Company", album: "Mostly Ghostly", released: "1977", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkaLU8IFkCCYEi6dtvPubvMzIXwiVIkJRIic4GPDh_4Q&s" },

  { artist: "", album: "", released: "", spotify: "" },

]);
