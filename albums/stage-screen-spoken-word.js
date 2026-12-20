/* Stage & Screen › Spoken Word
   ----------------------------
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

  { artist: "Aim Record Distribution, Inc.", album: "Playhouse Presentation Of Terrifying Ghost Stories", released: "", spotify: "", cover: "https://i.discogs.com/tn4MBGsgmVvqRO0dixv2lxWPXFdo4YkzNs04IwesolI/rs:fit/g:sm/q:90/h:588/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI4ODM4/Njc3LTE2OTk0NjI5/MTUtMjY1NS5qcGVn.jpeg" },
  { artist: "Alfred Hitchcock", album: "Alfred Hitchcock Presents Ghost Stories for Young People", released: "1962", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNjyqFdSUPQMQIsxL4jrgbJFOsODfaOhRafpJeRUGom0VqakHi-F8ZW20e&s=10" },
  { artist: "Alfred Hitchcock", album: "Alfred Hitchcock presents Music to be Murdered By", released: "1958", spotify: "", pick: true },
  { artist: "Ambrose Bierce", album: "Tales Of Horror And Suspense (Read by Ugo Toppo)", released: "1967", spotify: "", cover: "https://i.discogs.com/Z1T4B7cnFQBzJMcXZLd9c05OPn3kcCHUs8Z_2OwXDm0/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTUyOTY3/NjYtMTUzMjg2NDU5/My00MzU1LmpwZWc.jpeg" },
  { artist: "Anthony D. P. Mann", album: "The Hearse Song (Score by The Slasher Film Festival Strategy)", released: "2017", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToflcyW4A2oDSrjXhuMIvqw3-aeZiLh7yA1DGsGu20haCcPcwagtqAIwWP&s=10" },
  { artist: "Arch Oboler", album: "Drop Dead! An Exercise In Horror!", released: "1962", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b273492e82750956529b7ddc6705" },
  { artist: "Arthur Writ, Cherney Berg", album: "Great Ghost Stories", released: "1973", spotify: "", cover: "https://i.discogs.com/n1jRmjdR593gfMBbDRSn4VKdTKqrPJNOVafILZWSXGI/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMzNjAy/MTQtMTMyNzc5NDAy/MS5qcGVn.jpeg" },
  { artist: "Billy Bletcher", album: "Walt Disney's The Legend Of Sleepy Hollow And Rip Van Winkle", released: "1965", spotify: "", cover: "https://i.discogs.com/jLZ0XNXf5hqVBTPelCqvB8DVNUbnauN_dtzKjmxLwuE/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMwODUx/NzItMTMxNTAwODI2/OS5qcGVn.jpeg" },
  { artist: "Bleak December Inc", album: "Return to Frightenstein", released: "2019", spotify: "" },
  { artist: "Boris Karloff", album: "An Evening With Boris Karloff And His Friends", released: "1967", spotify: "" },
  { artist: "Boris Karloff", album: "Tales Of The Frightened Volume I", released: "1963", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b273d36943de5c5996897a9797d7", pick: true },
  { artist: "Boris Karloff", album: "Tales Of The Frightened Volume II", released: "1963", spotify: "" },
  { artist: "Casper The Friendly Ghost", album: "Casper The Friendly Ghost: Haunted House Tales", released: "1973", spotify: "", cover: "https://i.discogs.com/bL_CMH_iGHHEyJrnZpzfCT-eW6vNPh9B-zWzP4hb23k/rs:fit/g:sm/q:90/h:600/w:586/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEwODY3/NzQtMTc0ODgxODcz/MS03ODgxLmpwZWc.jpeg" },
  { artist: "Casper The Friendly Ghost", album: "Casper, The Friendly Ghost And The Demon Of Darkness", released: "1976", spotify: "", cover: "https://m.media-amazon.com/images/I/61dDLNXWS1L._AC_UF1000,1000_QL80_.jpg" },
  { artist: "Cherney Berg, Gabriel Dell", album: "Famous Monsters Speak", released: "1963", spotify: "" },
  { artist: "Christopher Lee", album: "Dracula", released: "1998", spotify: "", cover: "https://i.discogs.com/MWKLmJYRmuR43REqBa0OSYFBA8YY1al3zfRUzuwTSmc/rs:fit/g:sm/q:90/h:600/w:591/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI3MjI1/NjUtMTcyNTgzNzIx/Mi0xNzE4LmpwZWc.jpeg" },
  { artist: "Christopher Lee", album: "Dracula (An Adaptation With Music And Sound, Of The Original, Classic Story)", released: "1966", spotify: "", cover: "https://i.discogs.com/jsGOWlHdx1f7k9YHGjHvFuW9_W0jLPiykNrFFtRr4OA/rs:fit/g:sm/q:90/h:598/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTExNTQ5/NDA4LTE1MTgzMTQ2/MzUtMzc4NC5qcGVn.jpeg" },
  { artist: "Count Chocula, Boo Berry, Frankenberry", album: "Count Chocula Goes to Hollywood", released: "1979", spotify: "", cover: "https://i.discogs.com/HKp24Z-ZCH9MZrzIJVsuBfXCgs8YhA-N0AtmNiz8rm8/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTQ0MDE4/MTItMTM2NDExNTcx/My01MDU3LmpwZWc.jpeg" },
  { artist: "Count Chocula, Boo Berry, Frankenberry", album: "Monster Adventures In Outer Space", released: "1979", spotify: "", cover: "https://i.discogs.com/MfpzS41til0z496rIS26LJNjHucAy5nx1VKpKKJKKT4/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTM3MjIy/MzEtMTcxNzE4NDgx/NC0zOTg3LmpwZWc.jpeg" },
  { artist: "Count Chocula, Boo Berry, Frankenberry", album: "The Monsters Go Disco", released: "1979", spotify: "", cover: "https://i.discogs.com/vbT056fE3d1ondWHokr6M3Ri86NY1RMDbFHSi8MnZoo/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTQ0MDE4/MDQtMTM2NDExNTY4/NS03NTIzLmpwZWc.jpeg" },
  { artist: "Denis Green and Anthony Boucher", album: "The New Adventures of Sherlock Holmes", released: "2001", spotify: "", cover: "https://i.ebayimg.com/images/g/Ff0AAOSw-0xYPT65/s-l640.jpg" },
  { artist: "Edgar Allan Poe", album: "Basil Rathbone Reads Edgar Allan Poe", released: "1958", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b273ac35bc413eb5287016dd325a", pick: true },
  { artist: "Edgar Allan Poe", album: "Edgar Allan Poe: The Imp Of The Perverse And Other Tales (Read by Vincent Price)", released: "1975", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGvqPEbEC3LrdzF34coGI5p7nwfbWUvR8cHNNxMrSXJ9yL5IvoLeLTO0g&s=10" },
  { artist: "Edgar Allan Poe", album: "Edgar Allan Poe's Ligeia (Read by Vincent Price)", released: "1977", spotify: "", cover: "https://uk.rarevinyl.com/cdn/shop/files/edgar-allan-poe-ligeia-us-vinyl-lp-album-record-tc1483-836539.jpg?v=1715841301" },
  { artist: "Edgar Allan Poe", album: "Fright", released: "1961", spotify: "", cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj0KSJ6pqpZS9QV2GrcqbXfqdoRz369xwqu2X9T_Fwb2fpjKFRnak0I2srKTUZlJ7qKtXf11L4VwXxpcbLwf9qZ1rdXJbeDlrXjIhz216CZw0rxcYQWyrfT3OKQEauhpKWsgsgq1HAJ6_k/s1600/fright.jpg" },
  { artist: "Edgar Allan Poe", album: "Horror", released: "1961", spotify: "", cover: "https://i.discogs.com/g_6rNMKhvsVnu-Kf2paophg-ivZGAjhVdpO5Va90QeE/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE0NzQ2/OTE3LTE1ODA3Nzkx/NjktOTgxNi5qcGVn.jpeg" },
  { artist: "Edgar Allan Poe", album: "Nightmare", released: "1962", spotify: "", cover: "https://i.discogs.com/ZtZAp-UTWgNg9r94uxAdV8TkIoP5sxDMkdpKuq6brKw/rs:fit/g:sm/q:90/h:600/w:593/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE3NzU2/MTQwLTE3MjQ2MzAy/MTAtNDcwNC5qcGVn.jpeg" },
  { artist: "Edgar Allan Poe", album: "Short Stories Of Edgar Allan Poe Vol. II (Read by Martin Donegan)", released: "1969", spotify: "", cover: "https://i.discogs.com/5M33Vhxmh9ZWMPgSxJgjxq7E5brMEiYA-hMBRpL6_Uc/rs:fit/g:sm/q:90/h:320/w:320/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTQ2MTA4/NzgtMTM2OTg3NTI3/NC00OTAxLmpwZWc.jpeg" },
  { artist: "Edgar Allan Poe", album: "Terror: The Son Of Horror", released: "1970", spotify: "", cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgaKJ-jOm2Z5HMaYnb3MK6UDaJ8ziqZeEHh6ncRA5PZvBGBEcUcX1ubyiQC2KVQc3CetAOGO0LBwo-P4AE0yQpbDmtMEHfFLGQhO_96casphP4giKXZO48pZZFlP2FuCKW3K-oEEUg6i3cT/s1600/terror288.jpg" },
  { artist: "Edgar Allan Poe, W. W. Jacobs, Lafcadio Hearn, H.H. Munro", album: "Thrillers & Chillers", released: "1973", spotify: "", cover: "https://i.discogs.com/fj1AaIEWTMT3wYBAoAxhaQ2Mj-VoyerSO7tW1k9IQhw/rs:fit/g:sm/q:90/h:600/w:597/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE2MzE1/NDEtMTI5NDQzMTYz/My5qcGVn.jpeg" },
  { artist: "Erica Frost", album: "I Can Read About Ghosts", released: "1977", spotify: "", cover: "https://i.discogs.com/jpg02kNkcl8qUJJNif2ydL2ofXTpFoafQiShctsxZXI/rs:fit/g:sm/q:90/h:523/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIyOTY5/NTMtMTI3NTE3MTAy/NC5qcGVn.jpeg" },
  { artist: "Fangface", album: "Fangface", released: "1978", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToI6L9302yKvzGApXvORN7ziaOpENhfX8PFFigZ3uto6FqUBUHTO93hJ0J&s=10" },
  { artist: "Forrest J. Ackerman, Frank Coe", album: "Music For Robots", released: "1961", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b2730f852180542d1f5a7dad1d40" },
  { artist: "George S. Irving", album: "Scary Stories To Tell In The Dark", released: "1986", spotify: "", cover: "https://images.genius.com/cc85cf9fcccc631864b319e4a7e7debe.360x360x1.jpg" },
  { artist: "H.P. Lovecraft", album: "Roddy McDowall Reads The Horror Stories Of H.P. Lovecraft", released: "1966", spotify: "", cover: "https://i.discogs.com/49nqmEyu_tHkT3Js5D2c07pn_626v1PHEMTBEdSmTnY/rs:fit/g:sm/q:90/h:500/w:508/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTQ2ODg5/ODYtMTM3MjI5MDU3/My05MTk3LmpwZWc.jpeg" },
  { artist: "H.P. Lovecraft", album: "The Case Of Charles Dexter Ward (Read by Andrew Leman, Score by Chris Bozzone & Slasher Film Festival Strategy)", released: "2024", spotify: "", cover: "https://cadabrarecords.com/cdn/shop/files/0632344A-9FC7-45EE-8043-773A425E017D_1024x.jpg?v=1732738714" },
  { artist: "H.P. Lovecraft", album: "The Festival (Read by Andrew Leman; Music by Fabio Frizzi)", released: "2020", spotify: "", cover: "https://i.discogs.com/6n0wNBUzcrCpmsqK6-y8uiyMIbezY3nZEgdYq8_coZI/rs:fit/g:sm/q:90/h:599/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIxMTE3/NDgxLTE2Mzc4NDk5/NDUtNTAwNS5qcGVn.jpeg" },
  { artist: "John Ciardi", album: "You Read To Me, I'll Read To You", released: "1962", spotify: "", cover: "https://i.discogs.com/wGDHIRgz8pW65o3CY2UXM4t2GUAVflqIqDbZvJg-VAk/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTUxMjM3/NzMtMTQ2MTk4NDQz/NC0yMTg3LmpwZWc.jpeg" },
  { artist: "Louise Huebner", album: "Louise Huebner's Seduction Through Witchcraft", released: "1969", spotify: "" },
  { artist: "Martha Wentworth", album: "Terror Tales", released: "1959", spotify: "", cover: "https://i.discogs.com/BJ16GEzKQByKTTawI-3MtGPxg0RsA4ANj4WJNLxNU7g/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI2MTQ5/MzU4LTE2NzY3NjIw/NjktNTMxOC5qcGVn.jpeg" },
  { artist: "Mercury Radio Theater", album: "The Death and Life of the Undead Boy", released: "2003", spotify: "" },
  { artist: "Neal Adams", album: "A Story Of Dracula, The Wolfman, and Frankenstein", released: "1975", spotify: "", cover: "https://i.discogs.com/Fgn1GRG_hu3hbeMY4WTKVhtdNikiQ_B8H6EL1k5EYjs/rs:fit/g:sm/q:90/h:599/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTQ5NTg4/MTktMTQxNDkxOTg5/Mi00ODk5LmpwZWc.jpeg" },
  { artist: "Nelson Olmsted", album: "Sleep No More! Famous Ghost And Horror Stories", released: "1956", spotify: "" },
  { artist: "Nelson Olmsted", album: "Tales Of Terror", released: "1971", spotify: "", cover: "https://i.discogs.com/1rJEiI7k2rM7PGGqUr-S2J3GDVNncCM3BY_Jn7b2M14/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTUxMjIx/NTgtMTUzNDIxMzIz/NS05MzkxLmpwZWc.jpeg" },
  { artist: "Power Records", album: "Dracula - Terror in the Snow", released: "1974", spotify: "", cover: "https://i.discogs.com/ln_aXAm-oLNpT6EqQHl9uQUpkgKQosy4WBmceNvTeW0/rs:fit/g:sm/q:90/h:600/w:419/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTY4NzQz/NDEtMTQyODQ4NDg4/MC0yOTMyLmpwZWc.jpeg" },
  { artist: "Power Records", album: "Dracula - Terror in the Snow v2", released: "1974", spotify: "", cover: "https://m.media-amazon.com/images/I/61lVYaIA-lL.jpg" },
  { artist: "Power Records", album: "Man-Thing: Night Of The Laughing Dead!", released: "1974", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS90Yhr-wuq6Qn5bDtIAgAnrxMTTOECXmJNOaWOJFqlutPjV_Z7nxQ4Pgh_&s=10" },
  { artist: "Power Records", album: "The Curse of the Werewolf", released: "1974", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLthOlq8rv_BJWPWdDvIe5pHTDVb8cH_Z0nfPLPgBG9d2vHxyfkdtyOlE&s=10" },
  { artist: "Power Records", album: "The Monster Of Frankenstein", released: "1974", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQmaFeisPy1WCNswd3hA7A2y_ILW5A7-9KvZLT8OLQ_c4gGvgSUwxuiKT5&s=10" },
  { artist: "Rev. Patrick J. Berkery, Ph.D.", album: "The Rite Of Exorcism", released: "1974", spotify: "", cover: "https://i.discogs.com/XovhmK4HatAv1chqAQ_321rpATcqLFwgXvTZat03h7Q/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI4MzU2/NDI3LTE2OTc0MDA5/NDctNTA4Ni5qcGVn.jpeg" },
  { artist: "Robert Bright", album: "Georgie and the Noisy Ghost (Read by George Rose; Music by Michael Lobel)", released: "1980", spotify: "", cover: "https://i.discogs.com/0g7qtUEElzz3PZ1_1jNMLhTO2i1QRm3o7-9qdChPFnY/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTY3NzM4/NDEtMTQyNjM0NzY2/NC02NDQxLmpwZWc.jpeg" },
  { artist: "The Wonderland Imagination Theatre", album: "The Invisible Man", released: "1974", spotify: "", cover: "https://i.discogs.com/hyzlmSl_KAdtXL5cT2QZVMakzmxD11zjWgvWQFhgV1E/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMwMzk3/MDUtMTMxMjkwNTUy/NC5qcGVn.jpeg" },
  { artist: "Thomas Ligotti", album: "Mrs. Rinaldi's Angel (Read by Jon Padgett; Score by Chris Bozzone)", released: "2022", spotify: "", cover: "https://cadabrarecords.com/cdn/shop/products/Rinaldi_scoverfront_7215eed4-9963-46e2-a0d3-3e2af41929d5.jpg?v=1666222220" },
  { artist: "Washington Irving", album: "The Legend Of Sleepy Hollow", released: "1968", spotify: "", cover: "https://i.discogs.com/IE8tzVoi_IEXoKPgVwB6catNDXNpDzSvYtPeUcfr7UQ/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMwNDIz/NzQtMTMxMzAyODgw/MS5qcGVn.jpeg" },
  { artist: "William Castle", album: "William Castle's Ghost Story", released: "1972", spotify: "" },

  { artist: "", album: "", released: "", spotify: "" },

]);
