/* Pop / Synth-Pop / Art Pop
   -------------------------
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

  { artist: "ABC", album: "The Lexicon of Love", released: "1982", spotify: "https://open.spotify.com/album/1vkql5n4Vb9j5XG3yxOU66" },
  { artist: "Adele", album: "21", released: "2011", spotify: "https://open.spotify.com/album/0Lg1uZvI312TPqxNWShFXL" },
  { artist: "Alex Cameron", album: "Late to Set", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1EmdIeTqmdUAXlVOuN4Xw267t4kr5wln9?usp=drive_link", cover: "https://images.genius.com/8422e4b8b3ad86be06a2c710a12e293e.1000x1000x1.png" },
  { artist: "Alex Cameron", album: "Miami Memory", released: "2019", spotify: "" },
  { artist: "Alice Longyu Gao", album: "Let's Hope Heteros Fail, Learn, and Retire", released: "2023", spotify: "", link: "https://drive.google.com/drive/folders/1TkX8qXU_GuiZBI7tfMXKy-d5NDsTY7ev?usp=drive_link", cover: "https://images.genius.com/9fcb5a00edd58ea8497e4bc243fdfd7c.1000x1000x1.png" },
  { artist: "Amaarae", album: "Black Star", released: "2025", spotify: "" },
  { artist: "Amaarae", album: "Fountain Baby", released: "2023", spotify: "" },
  { artist: "Anohni", album: "Hopelessness", released: "2016", spotify: "" },
  { artist: "Antony and the Johnsons", album: "I Am a Bird Now", released: "2005", spotify: "" },
  { artist: "Ariel Pink", album: "Pom Pom", released: "2014", spotify: "" },
  { artist: "Ariel Pink's Haunted Graffiti", album: "Before Today", released: "2010", spotify: "https://open.spotify.com/album/1dO7qBlkQXYENJaHfK7h56" },
  { artist: "Bat for Lashes", album: "Two Suns", released: "2009", spotify: "" },
  { artist: "Billie Eilish", album: "When We All Fall Asleep, Where Do We Go?", released: "2019", spotify: "https://open.spotify.com/album/0S0KGZnfBGSIssfF54WSJh" },
  { artist: "Björk", album: "Debut", released: "1993", spotify: "" },
  { artist: "Björk", album: "Homogenic", released: "1997", spotify: "https://open.spotify.com/album/0HMsmYvoT1h2x1C4di5faf" },
  { artist: "Björk", album: "Post", released: "1995", spotify: "https://open.spotify.com/album/2Ul7B1LEHxXzYubtkTMENs" },
  { artist: "Björk", album: "Vespertine", released: "2001", spotify: "" },
  { artist: "Björk", album: "Vulnicura", released: "2015", spotify: "" },
  { artist: "Black Dresses", album: "Peaceful as Hell", released: "2020", spotify: "" },
  { artist: "Brian Wilson", album: "Brian Wilson Presents Smile", released: "2004", spotify: "" },
  { artist: "Broadcast", album: "Work and Non Work", released: "1997", spotify: "" },
  { artist: "Caroline Polachek", album: "Desire, I Want to Turn Into You", released: "2023", spotify: "" },
  { artist: "Charli XCX", album: "Brat", released: "2024", spotify: "" },
  { artist: "Charli XCX", album: "Charli", released: "2019", spotify: "https://open.spotify.com/album/386IqvSuljaZsMjwDGGdLj" },
  { artist: "Charli XCX", album: "Vroom Vroom", released: "2016", spotify: "" },
  { artist: "Chromatics", album: "Kill for Love", released: "2012", spotify: "https://open.spotify.com/album/2HWmdX85qrJMwBJajU8xQZ" },
  { artist: "Cindy Lee", album: "Diamond Jubilee", released: "2024", spotify: "" },
  { artist: "Clarence Clarity", album: "No Now", released: "2015", spotify: "" },
  { artist: "Cut Copy", album: "In Ghost Colours", released: "2008", spotify: "https://open.spotify.com/album/34NNRiAunm4I1jvmviZrBE" },
  { artist: "Depeche Mode", album: "Violator", released: "1990", spotify: "https://open.spotify.com/album/5g3Yi15plTSMaq6tYiuw8p" },
  { artist: "Destroyer", album: "Kaputt", released: "2011", spotify: "https://open.spotify.com/album/4WtvNVR7QeHUZGtHth9zND" },
  { artist: "Dorian Electra", album: "Flamboyant", released: "2019", spotify: "" },
  { artist: "Electronic", album: "Electronic", released: "1991", spotify: "" },
  { artist: "Fever Ray", album: "Fever Ray", released: "2009", spotify: "" },
  { artist: "Fever Ray", album: "Plunge", released: "2017", spotify: "" },
  { artist: "Fever Ray", album: "Radical Romantic", released: "2023", spotify: "", link: "https://drive.google.com/drive/folders/1tO0V-osOa3Q_BRy5Ti9gtF17D3npwWm8?usp=drive_link", cover: "https://images.genius.com/b4ce8484e03f892a1c61fc2d4deef482.1000x1000x1.png" },
  { artist: "Fine", album: "Jazz Dreams", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1_1LBizw6_Z6o4HdHGtRAden5jBxWmGQ7?usp=drive_link" },
  { artist: "Fiona Apple", album: "Extraordinary Machine", released: "2005", spotify: "https://open.spotify.com/album/1z0O8lKuQRs974S8wcRiAs" },
  { artist: "Fiona Apple", album: "Fetch the Bolt Cutters", released: "2020", spotify: "" },
  { artist: "Fiona Apple", album: "The Idler Wheel Is Wiser Than the Driver of the Screw and Whipping Cords Will Serve You More Than Ropes Will Ever Do", released: "2012", spotify: "" },
  { artist: "Fiona Apple", album: "When the Pawn...", released: "1999", spotify: "https://open.spotify.com/album/3o5EnVZNJXtfPV8tCoagjI" },
  { artist: "FKA Twigs", album: "LP1", released: "2014", spotify: "https://open.spotify.com/album/5VqGGKeWpIBRFh4M4XmqDK" },
  { artist: "FKA Twigs", album: "M3LL155X", released: "2015", spotify: "" },
  { artist: "FKA Twigs", album: "Magdalene", released: "2019", spotify: "" },
  { artist: "Ginger Root", album: "Nisemono", released: "2022", spotify: "" },
  { artist: "Glasser", album: "Ring", released: "2010", spotify: "" },
  { artist: "Gorillaz", album: "Demon Days", released: "2005", spotify: "https://open.spotify.com/album/0bUTHlWbkSQysoM3VsWldT" },
  { artist: "Gorillaz", album: "Gorillaz", released: "2001", spotify: "https://open.spotify.com/album/0YvYmLBFFwYxgI4U9KKgUm" },
  { artist: "Gorillaz", album: "Plastic Beach", released: "2010", spotify: "https://open.spotify.com/album/2dIGnmEIy1WZIcZCFSj6i8" },
  { artist: "Grimes", album: "Art Angels", released: "2015", spotify: "https://open.spotify.com/album/5hB4jVN4ZHpubyiMmW81K1" },
  { artist: "Grimes", album: "Visions", released: "2012", spotify: "https://open.spotify.com/album/48a7rOjTzpD1zzJAteeveE" },
  { artist: "Helado Negro", album: "This Is How You Smile", released: "2019", spotify: "" },
  { artist: "Hot Chip", album: "Made in the Dark", released: "2008", spotify: "" },
  { artist: "Julia Holter", album: "Have You in My Wilderness", released: "2015", spotify: "" },
  { artist: "Kate Bush", album: "Hounds of Love", released: "1985", spotify: "https://open.spotify.com/album/5G5UwqPsxDKpxJLX4xsyuh" },
  { artist: "Kero Kero Bonito", album: "Civilisation I", released: "2019", spotify: "" },
  { artist: "Kirin J. Callinan", album: "Bravado", released: "2017", spotify: "" },
  { artist: "Kraftwerk", album: "The Man-Machine", released: "1978", spotify: "https://open.spotify.com/album/3eyz60xEK5dGEeZF1JJSi9" },
  { artist: "Kraftwerk", album: "Trans-Europe Express", released: "1977", spotify: "https://open.spotify.com/album/0HHRIVjvBcnTepfeRVgS2f" },
  { artist: "L'Rain", album: "Fatigue", released: "2021", spotify: "" },
  { artist: "Lady Gaga", album: "The Fame Monster", released: "2009", spotify: "https://open.spotify.com/album/034EE1ofh9OM6wJBqd2xYo" },
  { artist: "Lana Del Rey", album: "Born to Die", released: "2012", spotify: "https://open.spotify.com/album/4X8hAqIWpQyQks2yRhyqs4" },
  { artist: "Lana Del Rey", album: "Did You Know That There's a Tunnel Under Ocean Blvd", released: "2023", spotify: "" },
  { artist: "Lana Del Rey", album: "Norman Fucking Rockwell!", released: "2019", spotify: "https://open.spotify.com/album/5XpEKORZ4y6OrCZSKsi46A" },
  { artist: "Lily Allen", album: "Alright Still", released: "2006", spotify: "https://open.spotify.com/album/5ySBiY0v4b03yw98oRDKtS" },
  { artist: "Lorde", album: "Melodrama", released: "2017", spotify: "https://open.spotify.com/album/2B87zXm9bOWvAJdkJBTpzF" },
  { artist: "M83", album: "Dead Cities, Red Seas & Lost Ghosts", released: "2003", spotify: "" },
  { artist: "M83", album: "Hurry Up, We're Dreaming", released: "2011", spotify: "https://open.spotify.com/album/6R0ynY7RF20ofs9GJR5TXR" },
  { artist: "M83", album: "Saturdays = Youth", released: "2008", spotify: "" },
  { artist: "Madonna", album: "Like a Prayer", released: "1989", spotify: "https://open.spotify.com/album/48AGkmM7iO4jrELRnNZGPV" },
  { artist: "Madonna", album: "Like a Virgin", released: "1984", spotify: "https://open.spotify.com/album/2IU9ftOgyRL2caQGWK1jjX" },
  { artist: "Madonna", album: "Music", released: "2000", spotify: "https://open.spotify.com/album/3e3PxWKqv7lyZaR5d02abW" },
  { artist: "Magdalena Bay", album: "Imaginal Disk", released: "2024", spotify: "" },
  { artist: "Majical Cloudz", album: "Impersonator", released: "2013", spotify: "" },
  { artist: "Mariam the Believer", album: "Blood Donation", released: "2013", spotify: "" },
  { artist: "MGMT", album: "Oracular Spectacular", released: "2007", spotify: "https://open.spotify.com/album/6mm1Skz3JE6AXneya9Nyiv" },
  { artist: "Michael Jackson", album: "Off the Wall", released: "1979", spotify: "https://open.spotify.com/album/2ZytN2cY4Zjrr9ukb2rqTP" },
  { artist: "Michael Jackson", album: "Thriller", released: "1982", spotify: "https://open.spotify.com/album/2ANVost0y2y52ema1E9xAZ" },
  { artist: "Moses Sumney", album: "Aromanticism", released: "2017", spotify: "" },
  { artist: "Moses Sumney", album: "Græ", released: "2020", spotify: "" },
  { artist: "Nirosta Steel", album: "My Skyscraper", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1xllxcpWJrOfKj7HbxKiAH5ycbXMHT6MY?usp=drive_link" },
  { artist: "of Montreal", album: "Hissing Fauna, Are You the Destroyer?", released: "2007", spotify: "" },
  { artist: "Oklou", album: "Choke Enough", released: "2025", spotify: "" },
  { artist: "Olivia Rodrigo", album: "You Seem Pretty Sad for a Girl So in Love", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1smp_AQR2OyNMNelMOJrw3QpRpOzk8ACG?usp=drive_link", cover: "https://images.genius.com/5daebf09ec9470af00d7d708836a59e7.1000x1000x1.png" },
  { artist: "Panda Bear", album: "Person Pitch", released: "2007", spotify: "" },
  { artist: "Panda Bear", album: "Sinister Grift", released: "2025", spotify: "" },
  { artist: "Perfume Genius", album: "No Shape", released: "2017", spotify: "" },
  { artist: "Perfume Genius", album: "Put Your Back N 2 It", released: "2012", spotify: "" },
  { artist: "Perfume Genius", album: "Set My Heart on Fire Immediately", released: "2020", spotify: "" },
  { artist: "Pet Shop Boys", album: "Actually", released: "1987", spotify: "https://open.spotify.com/album/0p5QwhEke5P9mFY4CY9u4j" },
  { artist: "Pet Shop Boys", album: "Discography: The Complete Singles Collection", released: "1991", spotify: "" },
  { artist: "Pet Shop Boys", album: "Very", released: "1993", spotify: "" },
  { artist: "Peter Gabriel", album: "So", released: "1986", spotify: "https://open.spotify.com/album/2ikq6LspaBbUG2qyiV5qdx" },
  { artist: "Phoenix", album: "Wolfgang Amadeus Phoenix", released: "2009", spotify: "" },
  { artist: "Porter Robinson", album: "Nurture", released: "2021", spotify: "" },
  { artist: "Prefab Sprout", album: "Steve McQueen", released: "1985", spotify: "" },
  { artist: "Rina Sawayama", album: "Rina", released: "2017", spotify: "" },
  { artist: "Robyn", album: "Body Talk", released: "2010", spotify: "https://open.spotify.com/album/0Rzg7fqyWE39G6wKipxrns" },
  { artist: "Robyn", album: "Honey", released: "2018", spotify: "" },
  { artist: "Roxy Music", album: "For Your Pleasure", released: "1973", spotify: "https://open.spotify.com/album/6gKMWnGptVs6yT2MgCxw29" },
  { artist: "Roxy Music", album: "Roxy Music", released: "1972", spotify: "" },
  { artist: "Scott Engel", album: "Scott 4", released: "1969", spotify: "" },
  { artist: "Slayyyter", album: "Worst Girl in America", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/12rzqlhop6n5NrH880Vl9oFFQVuFMp6aZ?usp=drive_link" },
  { artist: "Spellling", album: "Portrait of My Heart", released: "2025", spotify: "" },
  { artist: "Spellling", album: "The Turning Wheel", released: "2021", spotify: "" },
  { artist: "Spice Girls", album: "Spice", released: "1996", spotify: "https://open.spotify.com/album/3x2jF7blR6bFHtk4MccsyJ" },
  { artist: "St. Vincent", album: "Daddy's Home", released: "2021", spotify: "" },
  { artist: "St. Vincent", album: "Strange Mercy", released: "2011", spotify: "https://open.spotify.com/album/1Lci4bx7JIuCC8pnBNX7ds" },
  { artist: "Stereolab", album: "Dots and Loops", released: "1997", spotify: "" },
  { artist: "Taylor Swift", album: "1989", released: "2014", spotify: "https://open.spotify.com/album/2QJmrSgbdM35R67eoGQo4j" },
  { artist: "Taylor Swift", album: "1989 (Taylor's Version)", released: "2023", spotify: "" },
  { artist: "Taylor Swift", album: "Red", released: "2012", spotify: "https://open.spotify.com/album/1EoDsNmgTLtmwe1BDAVxV5" },
  { artist: "The 1975", album: "I Like It When You Sleep, for You Are So Beautiful yet So Unaware of It", released: "2016", spotify: "https://open.spotify.com/album/12zl1WmHPFCSyKYbL4vBZn" },
  { artist: "The Beach Boys", album: "Pet Sounds", released: "1966", spotify: "https://open.spotify.com/album/2CNEkSE8TADXRT2AzcEt1b" },
  { artist: "The Comix", album: "Baby Huey", released: "1972", spotify: "", link: "https://drive.google.com/drive/folders/17hUWeV2oEmCAcTyWgzvZld6BRKAk-cnu?usp=drive_link", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs_vLMGXswhu0bI5pEdTZmXo2X0NOXPOlWEnlaTzoD0A&s" },
  { artist: "The Comix", album: "Casper, Casper (Whatcha Doin' On The Moon?)", released: "1972", spotify: "", link: "https://drive.google.com/drive/folders/19Z0fd4QqHP2bXd_LMf6eU-CE6awcPp8D?usp=drive_link", cover: "https://i.discogs.com/vyovS-Ef9iOUWjt-aGdFdE4aEbsWNs0Cgzl7JSnHXto/rs:fit/g:sm/q:90/h:397/w:398/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTc5NDgz/NTItMTQ1MjI0Mjgw/Ni05OTQ1LmpwZWc.jpeg" },
  { artist: "The Comix", album: "Hiding From Spooky", released: "1972", spotify: "", link: "https://drive.google.com/drive/folders/1o8O5hQ8JbvbFwAdyJZPQdyarb-aOYU5g?usp=drive_link", cover: "https://static.wikia.nocookie.net/harveycomics/images/a/aa/Hc_hfs.jpg/revision/latest?cb=20201117191757" },
  { artist: "The Comix", album: "Richie Rich And Casper", released: "1972", spotify: "", link: "https://drive.google.com/drive/folders/1dL0G6ZNxrzS8dJXgAtn08mVgqhnMaonK?usp=drive_link", cover: "https://i.discogs.com/te4mOfdMF3lhEz_Nqhjh-iyuwNUG3sMHr-M5KPf6LsE/rs:fit/g:sm/q:90/h:514/w:532/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEwNTQy/NzY5LTE2MTYyMzA4/ODItMjYxNC5qcGVn.jpeg" },
  { artist: "The Comix", album: "The Sad Sack Song", released: "1972", spotify: "", link: "https://drive.google.com/drive/folders/13nXI7a0JBS9L5Zfmx1dIzyL0SMm7GIQk?usp=drive_link", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwO0pOCZbdioADMmpFO9YQ8K2Z60W9tYL_1RXOYw6Utst4bAcwENlDYYFm&s=10" },
  { artist: "The Human League", album: "Dare", released: "1981", spotify: "https://open.spotify.com/album/3ls7tE9D2SIvjTmRuEtsQY" },
  { artist: "The Knife", album: "Shaking the Habitual", released: "2013", spotify: "" },
  { artist: "The Knife", album: "Silent Shout", released: "2006", spotify: "" },
  { artist: "Tinashe", album: "Popstar", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1lI_XldwFgZXAeDgWZBjg-9B6eb6oZy9y?usp=drive_link" },
  { artist: "Todd Rundgren", album: "Something/Anything?", released: "1972", spotify: "https://open.spotify.com/album/3fRCOoTbBsOITBWlCRCJQr" },
  { artist: "Tori Amos", album: "Boys for Pele", released: "1996", spotify: "" },
  { artist: "Tune-Yards", album: "Whokill", released: "2011", spotify: "" },
  { artist: "Underscores", album: "U", released: "2026", spotify: "", link: "https://drive.google.com/drive/folders/1SlYT-J1wal7lwl4kbk4CGJnYuHFFLS8X?usp=drive_link" },
  { artist: "Weyes Blood", album: "Titanic Rising", released: "2019", spotify: "" },
  { artist: "Yves Tumor", album: "Heaven to a Tortured Mind", released: "2020", spotify: "" },
  { artist: "Yves Tumor", album: "Safe in the Hands of Love", released: "2018", spotify: "" },

  { artist: "", album: "", released: "", spotify: "" },

]);
