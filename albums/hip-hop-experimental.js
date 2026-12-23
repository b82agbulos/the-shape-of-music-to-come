/* Hip Hop › Experimental Hip Hop / Abstract Hip Hop / Industrial Hip Hop
   ------------------------------------------------------------------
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

  { artist: "Basehead", album: "Play with Toys", released: "1992", spotify: "" },
  { artist: "Billy Woods and Kenny Segal", album: "Maps", released: "2023", spotify: "https://open.spotify.com/album/3VoX4iyvy7et6Qt47e2XwS" },
  { artist: "Bladee", album: "Cold Visions", released: "2024", spotify: "https://open.spotify.com/album/5fjDXtY8tws1sbPFHw34pL" },
  { artist: "By Storm", album: "My Ghosts Go Ghost", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1tu79abdW-6LVmjwsyLCFDJ8E33aoFarH?usp=drive_link", cover: "https://images.genius.com/6624f6e9744c52f0f8bd32c736148c75.1000x1000x1.png" },
  { artist: "clipping.", album: "Midcity", released: "2013", spotify: "https://open.spotify.com/album/1lgZgmdWGUt8Ypk5qgaRQH" },
  { artist: "clipping.", album: "CLPPNG", released: "2014", spotify: "https://open.spotify.com/album/2o9Bpjzo1KrJI4cqoaoD6U" },
  { artist: "clipping.", album: "Visions of Bodies Being Burned", released: "2020", spotify: "https://open.spotify.com/album/0b1q9se93BEqBl3kiltn33" },
  { artist: "Company Flow", album: "Funcrusher Plus", released: "1997", spotify: "https://open.spotify.com/album/0LVBW9MXkKtNI2Dxf4ADlL" },
  { artist: "Danger Mouse", album: "The Grey Album", released: "2004", spotify: "" },
  { artist: "Danny Brown", album: "Atrocity Exhibition", released: "2016", spotify: "https://open.spotify.com/album/3e7vtKJ3m1zVh38VGq2g3H" },
  { artist: "Danny Brown", album: "Old", released: "2013", spotify: "https://open.spotify.com/album/5SC0415RIGVX9ZfL0tfbAl" },
  { artist: "Danny Brown", album: "XXX", released: "2011", spotify: "https://open.spotify.com/album/3j21GO4l4W0w7hdF8JVPmo" },
  { artist: "Death Grips", album: "Bottomless Pit", released: "2016", spotify: "https://open.spotify.com/album/4dIPUQHheyH9e6ioplvNT2" },
  { artist: "Death Grips", album: "Exmilitary", released: "2011", spotify: "https://open.spotify.com/album/22NtKAfmX3WeI3bil5gWzc" },
  { artist: "Death Grips", album: "The Money Store", released: "2012", spotify: "https://open.spotify.com/album/1PQDjdBpHPikAodJqjzm6a", pick: true },
  { artist: "Death Grips", album: "The Powers That B", released: "2015", spotify: "https://open.spotify.com/album/5Y04ylQjDWsawOUJXzY4YO" },
  { artist: "Death Grips", album: "Year of the Snitch", released: "2018", spotify: "https://open.spotify.com/album/46eayJPxf1cBWWUqNa2MJJ" },
  { artist: "Dr. Octagon", album: "Dr. Octagonecologyst", released: "1996", spotify: "https://open.spotify.com/album/0GAqyZFjgaz6V5ozTS0dfW" },
  { artist: "Dr. Steel", album: "Dr. Steel Read-A-Long", released: "2006", spotify: "", link: "https://drive.google.com/drive/folders/120XXB9hBoaeWvPOxC5dmDKcj2Ud2H2TM?usp=drive_link", cover: "https://images.genius.com/19ccb4dcdaf4a1b262505f110de9ed02.400x401x1.jpg" },
  { artist: "Earl Sweatshirt", album: "Some Rap Songs", released: "2018", spotify: "https://open.spotify.com/album/66at85wgO2pu5CccvqUF6i" },
  { artist: "Gonjasufi", album: "A Sufi and a Killer", released: "2010", spotify: "https://open.spotify.com/album/3FfW96Pt3UxQlchDVhkaFi" },
  { artist: "Handsome Boy Modeling School", album: "So... How's Your Girl?", released: "1999", spotify: "https://open.spotify.com/album/11xrdpHkh2KUuxPGEfQZKG" },
  { artist: "J Dilla", album: "Donuts", released: "2006", spotify: "https://open.spotify.com/album/5fMlysqhFE0itGn4KezMBW", pick: true },
  { artist: "Jane Remover", album: "Revengeseekerz", released: "2025", spotify: "https://open.spotify.com/album/21b4cDNse2AMpj94ykfuON" },
  { artist: "JPEGMafia", album: "LP!", released: "2021", spotify: "https://open.spotify.com/album/4inXqcdjG79gV4m2mU8dQh" },
  { artist: "JPEGMafia", album: "Veteran", released: "2018", spotify: "https://open.spotify.com/album/468fNHUNiTbZuBY9DXJVOp" },
  { artist: "JPEGMafia and Danny Brown", album: "Scaring the Hoes", released: "2023", spotify: "https://open.spotify.com/album/3u20OXh03DjCUzbf8XcGTq" },
  { artist: "Ka", album: "Descendants of Cain", released: "2020", spotify: "https://open.spotify.com/album/0yhyMBfxKhjy1f7TsXXssl" },
  { artist: "Ka", album: "The Night's Gambit", released: "2013", spotify: "https://open.spotify.com/album/6qgD4yTSCUD02K2QISDSj2" },
  { artist: "Ka", album: "The Thief Next to Jesus", released: "2024", spotify: "" },
  { artist: "Kids See Ghosts", album: "Kids See Ghosts", released: "2018", spotify: "https://open.spotify.com/album/6pwuKxMUkNg673KETsXPUV" },
  { artist: "Kim Gordon", album: "The Collective", released: "2024", spotify: "https://open.spotify.com/album/4j9UADX3wZtXWolDNT3y3x" },
  { artist: "Madvillain", album: "Madvillainy", released: "2004", spotify: "https://open.spotify.com/album/19bQiwEKhXUBJWY6oV3KZk", pick: true },
  { artist: "MF DOOM", album: "Operation: Doomsday", released: "1999", spotify: "https://open.spotify.com/album/5bjUbZPVTEQcb6W3LquX1E" },
  { artist: "Milo", album: "Things That Happen At Day", released: "2013", spotify: "https://open.spotify.com/album/4MF4yT440OSuoEm3A07keC" },
  { artist: "Organized Konfusion", album: "Stress: The Extinction Agenda", released: "1994", spotify: "" },
  { artist: "Prefuse 73", album: "Extinguished: Outtakes", released: "2003", spotify: "https://open.spotify.com/album/0jdfQY2sPmzkwa1KtSDGbg" },
  { artist: "Prefuse 73", album: "One Word Extinguisher", released: "2003", spotify: "https://open.spotify.com/album/4HxVSDIZ8rbertWVDYFz9m" },
  { artist: "Prefuse 73", album: "Vocal Studies + Uprock Narratives", released: "2001", spotify: "https://open.spotify.com/album/6sJO4oNOs8b3owt7a3GHEe" },
  { artist: "Prince Paul", album: "A Prince Among Thieves", released: "1999", spotify: "https://open.spotify.com/album/4fyM6KHHFxkVDYqJA5k2nR" },
  { artist: "Quasimoto", album: "The Unseen", released: "2000", spotify: "https://open.spotify.com/album/03K0iYeTVKHyTf0kEBoloy" },
  { artist: "RJD2", album: "Deadringer", released: "2002", spotify: "https://open.spotify.com/album/1w4axtB9b76kdrTDhI5CBB" },
  { artist: "Shabazz Palaces", album: "Black Up", released: "2011", spotify: "https://open.spotify.com/album/7BivjtZDPMhWSyCPCt7rau" },
  { artist: "Sideshow", album: "Tigray Funk", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1f89PVNiJwYaRZUPfMEADmQ5Vb-Q17SJf?usp=drive_link" },
  { artist: "Tierra Whack", album: "Whack World", released: "2018", spotify: "https://open.spotify.com/album/6KIJuSluoZ4NYWAdOI0NRl" },

  { artist: "", album: "", released: "", spotify: "" },

]);
