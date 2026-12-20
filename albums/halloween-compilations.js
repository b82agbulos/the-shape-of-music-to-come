/* Halloween › Compilations
   ------------------------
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

  { artist: "Various Artists", album: "100 Hits: Halloween", released: "2009", spotify: "" },
  { artist: "Various Artists", album: "30's & 40's Era Halloween Vol. 1", released: "2012", spotify: "" },
  { artist: "Various Artists", album: "30's & 40's Era Halloween Vol. 2", released: "2012", spotify: "" },
  { artist: "Various Artists", album: "60's Groovy Freaks, Monsters & Geeks", released: "2010", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm2ydj67Fwe9x56_1D5gJgdoyEYRbBonqfsFPMjkXflMCAfTpKnhruFvE&s=10" },
  { artist: "Various Artists", album: "Beware! Insects And Spiders!", released: "2023", spotify: "", cover: "https://i.discogs.com/xk77sDYdG2GQ5RYZ2T6Uls5JhCNd0sUKrHEIiyepNS4/rs:fit/g:sm/q:90/h:597/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI4NjEy/NjAzLTE2OTg1NzQx/MjctOTE2MS5qcGVn.jpeg" },
  { artist: "Various Artists", album: "Blues, Blues, Hoodoo, Halloween: Scary Blues & Jazz 1925 to 1961", released: "2014", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWvIoN1ewMLVzrUzzMMSUIGh7bqDn65USnfjuUt-Y2XQ4V5NR_9tnD9dk&s=10" },
  { artist: "Various Artists", album: "Bomp in the Night!", released: "2006", spotify: "", cover: "https://i0.wp.com/halloweenshindig.com/wp-content/uploads/2023/10/350_bomp-in-the-night.jpg?ssl=1" },
  { artist: "Various Artists", album: "DooWop Halloween Is a Scream", released: "2005", spotify: "", cover: "https://i.discogs.com/U37L5vaMs7fQjT_vKHH709mixy2kfIUulIJGztpZKu0/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTc1ODQ5/ODAtMTUwMTE4ODA1/Ny03MjQ2LnBuZw.jpeg" },
  { artist: "Various Artists", album: "Dr. Demento Presents: Spooky Tunes & Scary Melodies", released: "1994", spotify: "", cover: "https://i.discogs.com/0kEF9yCmOlf-e_xPzbYmWpIzo4rbHfqDogGCphJuA_E/rs:fit/g:sm/q:90/h:589/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE5ODQx/MjUtMTUxNDk1ODY3/MS00OTAyLmpwZWc.jpeg" },
  { artist: "Various Artists", album: "Elvira Presents Vinyl Macabre - Oldies But Ghoulies (Vol. 1)", released: "1983", spotify: "", pick: true },
  { artist: "Various Artists", album: "Elvira's Gravest Hits", released: "2010", spotify: "" },
  { artist: "Various Artists", album: "Family Scarytime Classics", released: "1995", spotify: "", cover: "https://m.media-amazon.com/images/I/51J7QB3Z2WL.jpg" },
  { artist: "Various Artists", album: "Freaks Come Out At Night", released: "1998", spotify: "", cover: "https://fastly-s3.allmusic.com/release/mr0000018429/front/400/4qilkLbh3ppnCQQ5-If3V9_M69_UI9rrJSVvWL2-yAg=.jpg" },
  { artist: "Various Artists", album: "Garage Band Halloween Vol. 1", released: "2008", spotify: "", cover: "https://i.ebayimg.com/images/g/VHkAAOSwO-pkln2j/s-l400.jpg" },
  { artist: "Various Artists", album: "Garage Band Halloween Vol. 2", released: "2009", spotify: "", cover: "https://i.ebayimg.com/images/g/vOsAAOSwUWtkpJr3/s-l1200.jpg" },
  { artist: "Various Artists", album: "Ghastly Grooves", released: "1994", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b27356b0d994df86db88c5c2c49b" },
  { artist: "Various Artists", album: "Ghoul-Arama", released: "2000", spotify: "", cover: "https://i.discogs.com/M3r7ry6312cCMoe03pLCjMwuHJRXOvswrhhz5jIt5VU/rs:fit/g:sm/q:90/h:587/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMxOTIz/MjgwLTE3MjgyMDQ2/NTYtNDg0Ni5qcGVn.jpeg" },
  { artist: "Various Artists", album: "Greatest Ever! Halloween: The Definitive Collection", released: "2014", spotify: "", cover: "https://i.discogs.com/iD_4neji1hlel5k91mcs5zeAa4G3ovLyigWIHBX0SKw/rs:fit/g:sm/q:90/h:516/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE4Njkw/NjQ2LTE2NTQ5NjI0/NjgtNzY0Mi5qcGVn.jpeg" },
  { artist: "Various Artists", album: "Halloween a Go-Go", released: "2006", spotify: "https://open.spotify.com/album/3NQ3sZpQpWmjKu5r7Ki7b4" },
  { artist: "Various Artists", album: "Halloween Bash!", released: "2011", spotify: "https://open.spotify.com/album/2YgBxVcxqpeftgz5Ml8oPX" },
  { artist: "Various Artists", album: "Halloween Classics", released: "2008", spotify: "", cover: "https://i5.walmartimages.com/seo/Various-Artists-Halloween-Classics-Music-Performance-CD_70e1c8b0-f672-46e4-9aa4-3afd506d45e2.9b90451ee01220673e1dfc87286e9bc3.jpeg" },
  { artist: "Various Artists", album: "Halloween Classics - Evil, The Demented, And The Just Plain Weird", released: "2007", spotify: "https://open.spotify.com/album/1enJF32QND9fX6rOMl7wWI" },
  { artist: "Various Artists", album: "Halloween Classics: Songs That Scared The Bloomers Off Your Great Grandma", released: "2007", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b2739b97ef51e4c2a5e632a29d12" },
  { artist: "Various Artists", album: "Halloween Fright Nite", released: "2007", spotify: "", cover: "https://i.ebayimg.com/images/g/kq4AAOSw-89lUU6R/s-l1200.jpg" },
  { artist: "Various Artists", album: "Halloween Garage Blues", released: "2017", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDfZMoL5rEi7fsVs9b0d0ixzTQYylh2m2J83AS12vLbB6XwWLVO6LkLErh&s=10" },
  { artist: "Various Artists", album: "Halloween Garage Rock", released: "2009", spotify: "https://open.spotify.com/album/15xcNHSYqHZYL3cfzaqoLa" },
  { artist: "Various Artists", album: "Halloween Hits", released: "1991", spotify: "" },
  { artist: "Various Artists", album: "Halloween Hootenanny", released: "1998", spotify: "", pick: true },
  { artist: "Various Artists", album: "Halloween Horror Show", released: "2008", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b2733987507278a1e9b60b19b610" },
  { artist: "Various Artists", album: "Halloween Jam", released: "2000", spotify: "", cover: "https://m.media-amazon.com/images/I/71gzqjsCBYL.jpg" },
  { artist: "Various Artists", album: "Halloween Nuggets: Monster Sixties A Go-Go", released: "2014", spotify: "", pick: true },
  { artist: "Various Artists", album: "Halloween Nuggets: Haunted Underground Classics", released: "2022", spotify: "" },
  { artist: "Various Artists", album: "Halloween Party - 16 Scary Songs", released: "2004", spotify: "", cover: "https://i.scdn.co/image/ab67616d0000b2732520ab890be95c6c9ac49197" },
  { artist: "Various Artists", album: "Halloween Party Hits", released: "2008", spotify: "" },
  { artist: "Various Artists", album: "Halloween Party Monster Mix", released: "2008", spotify: "" },
  { artist: "Various Artists", album: "Halloween Scary Tales (25 Songs About Halloween)", released: "2009", spotify: "", cover: "https://i0.wp.com/basementofthebizarre.com/wp-content/uploads/2019/01/scan4.jpg?resize=640%2C630&ssl=1" },
  { artist: "Various Artists", album: "Halloween Spooktacular", released: "2013", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdsXRKLOI3zF-jI-Rb7bc6kdZGQtH-9xVPSAmR8J2Fz4rlBQuZyrZEhROy&s=10" },
  { artist: "Various Artists", album: "Halloween Stomp", released: "1990", spotify: "", cover: "https://i.ebayimg.com/images/g/UcQAAOxyni9TF0m5/s-l640.jpg" },
  { artist: "Various Artists", album: "Halloween's Gravest Hits [CD]", released: "2009", spotify: "https://open.spotify.com/album/0ZdHRjaJnoHDbYhPLBhv1U" },
  { artist: "Various Artists", album: "Halloween's Gravest Hits [Digital]", released: "2009", spotify: "" },
  { artist: "Various Artists", album: "Happy Horror Halloween", released: "2005", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgCzVSOnxwoQSbOeee8oYzNvddlBgBA-0Fvv-b6wcCxQ&s" },
  { artist: "Various Artists", album: "Haunted Hits", released: "1988", spotify: "", cover: "https://m.media-amazon.com/images/I/41904THDJJL.jpg" },
  { artist: "Various Artists", album: "Haunted Hits - An Hour of Scary Songs & Sounds", released: "1996", spotify: "", cover: "https://m.media-amazon.com/images/I/915jPkqPjAL._UF1000,1000_QL80_.jpg" },
  { artist: "Various Artists", album: "Haunted Motel", released: "1989", spotify: "https://open.spotify.com/album/4Kpv080Rd8skIg6yNgXKMA" },
  { artist: "Various Artists", album: "Haunting Halloween", released: "2012", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCmuYq5GRGqWuc2Oblfww_vUygUYoJP4srBqq2J7AIJSyOv19wWCPNOnI&s=10" },
  { artist: "Various Artists", album: "Have a Howlin' Halloween", released: "1997", spotify: "", cover: "https://i.ebayimg.com/00/s/MTU0OFgxNjAw/z/k6gAAOSwCyJhCqvs/$_57.JPG" },
  { artist: "Various Artists", album: "Hipster Halloween", released: "2011", spotify: "https://open.spotify.com/album/6dnVbQeZbGMV0i1t8tnbhi" },
  { artist: "Various Artists", album: "Horror Hop", released: "1994", spotify: "https://open.spotify.com/album/6YN45Iptj5KK0tjEuGWPxB" },
  { artist: "Various Artists", album: "Horror Rock Classics Vol. I", released: "1983", spotify: "", cover: "https://i.discogs.com/BMLKxo103ZbZZk7zGK85ldw27GINBloj2S8QKk2ymng/rs:fit/g:sm/q:90/h:600/w:583/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTczNDY4/OS0xMTUzMjg3OTkz/LmpwZWc.jpeg" },
  { artist: "Various Artists", album: "Horror Rock Classics Vol. II", released: "1983", spotify: "", cover: "https://i.discogs.com/APnX3rkZWz2svjfboUvyIjzOsjFuoRz9jQdlRVi5gQc/rs:fit/g:sm/q:90/h:600/w:576/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTExNzU0/NDktMTM5OTA3NjI4/Mi0xNjA5LmpwZWc.jpeg" },
  { artist: "Various Artists", album: "If The Broom Fits, Ride It!", released: "2014", spotify: "", cover: "https://terrordaves.com/wp-content/uploads/2014/09/ifthebroomfits.jpg?w=670" },
  { artist: "Various Artists", album: "Love At First Bite - Halloween Hits!", released: "2010", spotify: "https://open.spotify.com/album/0pidRwGTvVNfUXlTJ8NFFa" },
  { artist: "Various Artists", album: "Mondo Zombie Boogaloo", released: "2013", spotify: "" },
  { artist: "Various Artists", album: "Monster Bop", released: "1994", spotify: "" },
  { artist: "Various Artists", album: "Monster Halloween Hits", released: "2010", spotify: "https://open.spotify.com/album/3oWoad5DgU9ONRFpDsHKCQ" },
  { artist: "Various Artists", album: "Monster Hits", released: "1994", spotify: "", cover: "https://i.discogs.com/11uZd586hW9sFrNorf3seVo5HfddmUmjpvZ0sVqREX0/rs:fit/g:sm/q:90/h:385/w:400/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE5ODQx/NzUtMTQyMzk0Nzk3/Ny05NTMwLmpwZWc.jpeg" },
  { artist: "Various Artists", album: "Monster Party 2000 (Digital Version)", released: "2000", spotify: "https://open.spotify.com/album/3pFOPHhulkkfxaP87XvOiI" },
  { artist: "Various Artists", album: "Monster Rock 'N Roll Show", released: "1990", spotify: "" },
  { artist: "Various Artists", album: "Monster Sounds and 'Boppin' Tracks Vol. 1", released: "1995", spotify: "" },
  { artist: "Various Artists", album: "Monster Sounds and 'Boppin' Tracks Vol. 2", released: "1995", spotify: "", cover: "https://www.bear-family.com/media/image/d3/e4/e8/4000127707710_600x600.jpg" },
  { artist: "Various Artists", album: "Monsters, Ghouls, Goblins & Demons: The Essential Halloween Party Collection", released: "1999", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShOywKvFuznVfaF2Oddx8dJgYKbMmN-HYb5xZIFBH4HZArsOzkTATL3CsS&s=10" },
  { artist: "Various Artists", album: "Monsters, Vampires, Voodoos & Spooks - 33 Slabs of Undead Rock 'N' Roll", released: "2017", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS5BEuVMlpXNIjj1Yj9Ooo9vfrX6ex6LOIavbEb1N0eerEl_YPVb3Jd2rc&s=10" },
  { artist: "Various Artists", album: "Monstroville - Haunted Beach Party", released: "2017", spotify: "", cover: "https://m.media-amazon.com/images/I/81Xwsz-Kq3L.jpg" },
  { artist: "Various Artists", album: "More Halloween Nuggets: Haunted Underground Classics", released: "2023", spotify: "https://open.spotify.com/album/6i0K9AVdiAf5tUHkkEprjE" },
  { artist: "Various Artists", album: "Mostly Ghostly (More Horror For Halloween)", released: "2010", spotify: "" },
  { artist: "Various Artists", album: "Just Can't Get Enough: New Wave Halloween", released: "1998", spotify: "" },
  { artist: "Various Artists", album: "NOW That's What I Call Halloween", released: "2015", spotify: "" },
  { artist: "Various Artists", album: "Old Halloween Songs", released: "2011", spotify: "https://open.spotify.com/album/2ddZQiCaSSc3Qv73DJkoyZ" },
  { artist: "Various Artists", album: "Punk Rock Halloween: Loud, Fast & Scary! Vol I", released: "2017", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ5n50aapzlLAp0G1Hg344FwwALAR6ZhHF7NcOOs1ITg&s" },
  { artist: "Various Artists", album: "Return Of Halloween Nuggets", released: "2024", spotify: "" },
  { artist: "Various Artists", album: "Revenge of the Monster Hits", released: "1995", spotify: "", cover: "https://m.media-amazon.com/images/I/518GZ28YZ2L.jpg" },
  { artist: "Various Artists", album: "Rockin Bones", released: "2006", spotify: "" },
  { artist: "Various Artists", album: "Rockin' Nightmares", released: "", spotify: "", cover: "https://i.discogs.com/FOzVBmvJrzRlnwsGtKG6u7shrjyfltXqTMQPlPWLq6I/rs:fit/g:sm/q:90/h:480/w:496/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTM1MTc5/MjMtMTMzMzYxNzQw/Mi5qcGVn.jpeg" },
  { artist: "Various Artists", album: "Screemers", released: "1996", spotify: "", cover: "https://i.ebayimg.com/images/g/AjoAAOSwfMtZgoKm/s-l400.jpg" },
  { artist: "Various Artists", album: "Songs for Swinging Ghosts", released: "2015", spotify: "" },
  { artist: "Various Artists", album: "Spook Party", released: "2000", spotify: "", cover: "https://live.staticflickr.com/5058/5425919461_b3812faa4d_b.jpg" },
  { artist: "Various Artists", album: "Spooky Halloween Hits", released: "2012", spotify: "" },
  { artist: "Various Artists", album: "The Best of Halloween", released: "2013", spotify: "" },
  { artist: "Various Artists", album: "The Best of Horror", released: "2014", spotify: "" },
  { artist: "Various Artists", album: "The House Of Horrors", released: "2024", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQz2J-10Rb7lVAryQe8qc2DAYINXlzp40yFPwuecbGYxQ&s" },
  { artist: "Various Artists", album: "The Little Box of Halloween: I'm Going Slightly Mad: Music from the Dark Side of the Mind", released: "2015", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9hETqZm0U5kwH2hyQbkq9RtO3uyC4nfQ4J_rk6z_JzOyAb7RK9iTUaH8&s=10" },
  { artist: "Various Artists", album: "The Little Box of Halloween: The Zombie Horror CD Collection", released: "2015", spotify: "", cover: "https://fastly-s3.allmusic.com/release/mr0004444142/front/400/uzadJLXzc90cV2DgmTo-lCpQg_7iAU1wjqLgK_xGXts=.jpg" },
  { artist: "Various Artists", album: "The Monster Mash Rock 'N' Roll Party", released: "2000", spotify: "", cover: "https://i.ebayimg.com/images/g/ekkAAOSwAttk1dIx/s-l1200.jpg" },
  { artist: "Various Artists", album: "The Party Mix - Halloween", released: "2014", spotify: "", cover: "https://i.discogs.com/ZefjqkjOW0TnAFWe0pOG08-ISXD-wWnLKWLUgaKKm-k/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTkyMjQx/MzUtMTQ3Njk3MTYz/MS00Nzg0LmpwZWc.jpeg" },
  { artist: "Various Artists", album: "The Shadow Knows More: 35 Scary Tales From The Vaults Of Horror", released: "2020", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQrKvGRHzrCYy_2v5HX6H_Wbl7kcwlNv6fkfCAqXSxrLaL1POhWlT5F1Q&s=10" },
  { artist: "Various Artists", album: "The Shadow Knows: 34 Scary Tales From The Vaults Of Horror", released: "2018", spotify: "" },
  { artist: "Various Artists", album: "The Spooky Swingin' Sounds of Kreepsville Manor", released: "2006", spotify: "", cover: "https://i.discogs.com/Ujk9rIWgm4xCQ5Qdl7Dan875XUqWCWD3Qsep35BSVX4/rs:fit/g:sm/q:90/h:480/w:480/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTM5NTg4/MTQtMTM1MDU0NzI3/NS05ODY4LmpwZWc.jpeg" },
  { artist: "Various Artists", album: "The Ultimate Rockin: Halloween Party", released: "2009", spotify: "" },
  { artist: "Various Artists", album: "The Very Best Of Trash Horror", released: "1987", spotify: "", cover: "https://i.discogs.com/f1cVzs4t7xrPAybLFuPQfz4K0O3yn_S6lSljUoZ1MjE/rs:fit/g:sm/q:90/h:480/w:481/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIxOTc3/OTctMTM1ODI0Njc3/OS05NTU4LmpwZWc.jpeg" },
  { artist: "Various Artists", album: "The Zombie Horror CD Collection", released: "2010", spotify: "", cover: "https://i.scdn.co/image/ab67616d00001e020c7c8fbc4b558897bde10043" },
  { artist: "Various Artists", album: "These Ghoulish Things: Horror Hits for Halloween", released: "2005", spotify: "" },

  { artist: "", album: "", released: "", spotify: "" },

]);
