/* Halloween
   ---------
   Records filed under Halloween but NOT in one of its sections.
   The sections have their own files:
     albums/halloween-compilations.js   (Compilations)
     albums/halloween-playlists.js   (Playlists)
     albums/halloween-stage-screen.js   (Stage & Screen)
     albums/halloween-podcasts.js   (Podcasts / Broadcasts)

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

  { artist: "Bob McFadden And Dor", album: "Songs Our Mummy Taught Us", released: "1959", spotify: "https://open.spotify.com/album/5zwurPMQVlTP8RhiSzL2ew" },
  { artist: "Bobby (Boris) Pickett and The Crypt-Kickers", album: "Monster Mash", released: "1973", spotify: "https://open.spotify.com/album/5naJTSCAnIVRMEfxTXBLhb" },
  { artist: "Bobby (Boris) Pickett and The Crypt-Kickers", album: "The Original Monster Mash", released: "1962", spotify: "https://open.spotify.com/album/58bEJGRsEmiK3qQoBsU3J5", pick: true },
  { artist: "Children Of The Night", album: "Dinner With Drac!", released: "1976", spotify: "" },
  { artist: "Dark Asylum Music", album: "The Terror Cycle", released: "2004", spotify: "" },
  { artist: "Dave Miller", album: "Midnight Fever: The Ultimate Horror Party Rock", released: "2000", spotify: "", cover: "https://a.allegroimg.com/original/118947/2bc380e5460b9002162ee3ab1508/DAVID-MILLER-MIDNIGHT-FEVER-THE-ULTIMATE-HORROR-PARTY-ROCK-CD-2000" },
  { artist: "Dickie Goodman", album: "The Monster Album - Dickie Goodman's Halloween", released: "2009", spotify: "https://open.spotify.com/album/0p1SUuePBr7PVuEEX4ll7W" },
  { artist: "Don Hinson & The Rigamorticians", album: "Monster Dance Party", released: "1964", spotify: "https://open.spotify.com/album/4Ucm5B1SXAUCRuuBFQUPWE" },
  { artist: "Eddie And The Monsters", album: "Whatever Happened To Eddie", released: "1983", spotify: "", cover: "https://m.media-amazon.com/images/M/MV5BMzJmZjQwM2ItYjE2OC00OGZiLWI3YjYtYTM5MDJmZTZiMDc5XkEyXkFqcGc@._V1_.jpg" },
  { artist: "Frankenstein And The All-Star Monster Band", album: "Frankenstein And The All-Star Monster Band", released: "1984", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b273c578e8b39f1abbc08703aaa0" },
  { artist: "Frankie Stein And His Ghouls", album: "Ghoul Music", released: "1965", spotify: "" },
  { artist: "Frankie Stein And His Ghouls", album: "Introducing Frankie Stein And His Ghouls", released: "1964", spotify: "" },
  { artist: "Frankie Stein And His Ghouls", album: "Monster Melodies", released: "1965", spotify: "" },
  { artist: "Frankie Stein And His Ghouls", album: "Monster Sounds And Dance Music", released: "1965", spotify: "https://open.spotify.com/album/79gjlsilqYSHMBccSj5V7c" },
  { artist: "Frankie Stein And His Ghouls", album: "Shock! Terror! Fear!", released: "1965", spotify: "" },
  { artist: "Hans Conried and Alice Pearce", album: "Monster Rally", released: "1959", spotify: "" },
  { artist: "John Zacherle", album: "Monster Mash", released: "1962", spotify: "" },
  { artist: "John Zacherle", album: "Zacherle's Monster Mash Party", released: "2013", spotify: "", cover: "https://i.ebayimg.com/00/s/MTYwMFgxNTcw/z/jaMAAOSwpCBmJpn5/$_57.JPG?set_id=880000500F" },
  { artist: "John Zacherley", album: "Dead Man's Ball", released: "1995", spotify: "", cover: "https://fastly-s3.allmusic.com/release/mr0001853023/front/220/_8g9_zlrZefFDvHwjtyRXFWnbEN5fCjifro6xhIBuB4=.jpg" },
  { artist: "John Zacherley", album: "Scary Tales", released: "1963", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b2738bd5aadf42f5ccabbc0fe827" },
  { artist: "John Zacherley", album: "Spook Along With Zacherley", released: "1960", spotify: "", pick: true },
  { artist: "Lonesome Wyatt And The Holy Spooks", album: "Halloween Is Here", released: "2013", spotify: "https://open.spotify.com/album/43op57x1EWg3AkENNKWkDK" },
  { artist: "Lucille Wood", album: "Halloween", released: "", spotify: "", cover: "https://i.ytimg.com/vi/_JPppxMSwU4/hqdefault.jpg" },
  { artist: "Michael Hedstrom", album: "Clive Manor", released: "2001", spotify: "" },
  { artist: "Oscar Brand", album: "Trick Or Treat: Hallowe'en Celebrated In Story And Song", released: "1981", spotify: "", cover: "https://i.discogs.com/7ockfebrHCoJ__mrXL5Ii9QUOyoolI3HjMIRw17GoKw/rs:fit/g:sm/q:90/h:600/w:596/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTU1ODIx/OTYtMTczMDQwMzM1/MC02NzQ2LmpwZWc.jpeg" },
  { artist: "Playtime", album: "Spooky Music For Spooky Occasions", released: "1950", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEs5AAu7NBpA1SbRDNFGCBhUE0wAqNeFkY39WEYMLohnbT6RW37-MDQGic&s=10" },
  { artist: "Ruth Roberts, Gene Piller, Bill Katz", album: "Halloween Songs That Tickle Your Funny Bone", released: "1974", spotify: "", cover: "https://i.discogs.com/T2zGR07EbkP3sofyTREJVVM-8zhN4bKBI4K90_moNBQ/rs:fit/g:sm/q:90/h:600/w:582/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTQ3MzYx/NDAtMTM3Mzg1MTQy/Mi04OTI5LmpwZWc.jpeg" },
  { artist: "Sounds Records", album: "Music for Monsters", released: "", spotify: "", cover: "https://i.pinimg.com/736x/b8/65/b1/b865b16c2bc0fd1c67bcee46e5950121.jpg" },
  { artist: "Spike Jones", album: "A Spooktacular in Screaming Sound!", released: "1959", spotify: "https://open.spotify.com/album/3wll5CiPffR9GJ1UaJAaMM" },
  { artist: "The Creed Taylor Orchestra", album: "Panic: The Son Of Shock", released: "1960", spotify: "" },
  { artist: "The Creed Taylor Orchestra", album: "Shock: Music in Hi-Fi", released: "1958", spotify: "", pick: true },
  { artist: "The Munsters", album: "The Munsters", released: "1964", spotify: "" },
  { artist: "The Peter Pan Players", album: "Monster Mash", released: "1973", spotify: "" },
  { artist: "The Vampires", album: "At The Monster Ball", released: "1964", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuYjH99jMQKzbrw7_R8dTCmlkkxGjbT1HlhQ6Kw04EPJ-hmns5gdoMgec&s=10" },
  { artist: "The Wonderland Singers", album: "Spooky Halloween", released: "1974", spotify: "", cover: "https://i1.sndcdn.com/artworks-000095669095-t4ijw9-t500x500.jpg" },
  { artist: "Verne Langdon", album: "Halloween Spooktacular! - Horrific Scary Scores & Sounds", released: "1985", spotify: "", cover: "https://i.discogs.com/mt2hxBjcEjFuuGspz1wfJzpB46-G_1XtCNIdk1Xq2sA/rs:fit/g:sm/q:90/h:297/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTUzMTg3/NDItMTM5MDQyMTk5/NC0yNjQ4LmpwZWc.jpeg" },
  { artist: "Verne Langdon", album: "Music For Magicians", released: "1974", spotify: "" },
  { artist: "Wende and Harry Devlin", album: "Old Witch Rescues Halloween", released: "1974", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROC4Igf51UfPC0dYthyZQyqKYJwf2jkr6r-p2hR_hxcUB2kahSLOHcHNU&s=10" },

  { artist: "", album: "", released: "", spotify: "" },

]);
