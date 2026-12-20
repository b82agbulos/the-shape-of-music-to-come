/* Halloween › Stage & Screen › Spoken Word
   ----------------------------------------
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

  { artist: "Al Zanino", album: "The Vampire Speaks", released: "1977", spotify: "", cover: "https://i.discogs.com/4cqn5RGLoUhokJ0latfSv7DdsrJ3yxA0cxamG8hehb8/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTUzODg4/NzktMTc0NTc1NzQ4/NS02MzAzLmpwZWc.jpeg" },
  { artist: "Ball Records", album: "Ghost Stories: 2 Complete Halloween Ghost Stories", released: "1963", spotify: "", cover: "https://i.ytimg.com/vi/_5qMezsfzvE/hqdefault.jpg?sqp=-oaymwEmCOADEOgC8quKqQMa8AEB-AGeAoACoAKKAgwIABABGHIgSSgmMA8=&rs=AOn4CLDjSKIzaQ_5FGOSBqHPlYAYGRpp7Q" },
  { artist: "Bob McFadden", album: "Georgie", released: "1968", spotify: "", cover: "https://i.discogs.com/gKrf6vrIXA-Vnme0u9gTdcBKHu80EQVruA9esDcQQoA/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTgzMzU4/NDItMTQ1OTYwODg5/NS0zNTY1LmpwZWc.jpeg" },
  { artist: "Carol Darr & Mark Masuoka", album: "Haunted House Party Kit", released: "1975", spotify: "", cover: "https://i.discogs.com/gnhSftI3vmr4lMtN8f-LENq9747I9C11kaW-quJJgaU/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIyNTE3/NDU5LTE2NDczNDM4/MjktMTU2MS5qcGVn.jpeg" },
  { artist: "Charles M. Schulz", album: "It's The Great Pumpkin, Charlie Brown", released: "1978", spotify: "", cover: "https://m.media-amazon.com/images/I/51LAjq3aQ5L._UF1000,1000_QL80_.jpg", pick: true },
  { artist: "Classroom Materials Company", album: "Halloween", released: "", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQvLdE3A-g8KpJ1pket2nMVfaBuc_HiUieXNlq99ALcw&s" },
  { artist: "Eva-Tone Soundsheets", album: "A Spooky Sounding Halloween Story", released: "1975", spotify: "", cover: "https://i.discogs.com/0Y4vsGJPmPXp2UmOMCBE4PtsuvYW32K5wokrmpMZUic/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIxMDk4/Mjg0LTE2Mzc3MDU3/MzQtNjMxMC5qcGVn.jpeg" },
  { artist: "Fat Albert And The Cosby Kids", album: "Halloween", released: "1972", spotify: "", cover: "https://i.etsystatic.com/12310532/r/il/bae615/6958040933/il_fullxfull.6958040933_nj0e.jpg" },
  { artist: "Haunted House Music Co.", album: "The Ride Of The Headless Horseman", released: "1986", spotify: "", cover: "https://i.discogs.com/hvevXIi5dtlWND9df2iMLkj8jLKjmYBI3du4vmUvdwc/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI3MjIw/OTItMTI5ODA5NTM3/MC5qcGVn.jpeg" },
  { artist: "Lionel Barrymore", album: "Hallowe'en", released: "1947", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjlrg5odg3pVY10qDHTeT6ix0Wbm2osf1BKVVHk0amHODnxnEUku6xZUPw&s=10" },
  { artist: "Mike Warnke", album: "A Christian Perspective On Halloween", released: "1979", spotify: "", cover: "https://i.discogs.com/mrZSrK9RH6lWIp1PVDAPlmH46FJfb0uJ_otgNXvvw4k/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI4ODA0/MzAtMTQzMDIyNjU4/Ni00Nzg4LmpwZWc.jpeg" },
  { artist: "Scholastic Records", album: "Selections From \"The Haunted House And Other Spooky Poems And Tales\"", released: "1970", spotify: "", cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtRD6sxELUiuLxNRSYQC7AQFb_g8f1o5KnotZ1IAEAswroeK9t7H2Q8tTC&s=10" },
  { artist: "Scholastic Records", album: "The Teeny Tiny Woman (A Folktale)", released: "1968", spotify: "", cover: "https://i.discogs.com/NN1KPGI4gqt3pCAyPDw4T3myE6Hbl_gil_T8vC2AG8o/rs:fit/g:sm/q:90/h:600/w:595/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTM5NDkw/MjktMTM1MDIyMTc3/Mi03NTcyLmpwZWc.jpeg" },
  { artist: "The Folktellers", album: "Chillers", released: "1983", spotify: "", cover: "https://i.discogs.com/xwIK6WqKGWkbXsgo7HV-D5uT2LicjfjYMpJnmG6AmnU/rs:fit/g:sm/q:90/h:592/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTY0NjQ3/MTEtMTUwMTYyNzUw/NS0xMzY0LmpwZWc.jpeg" },
  { artist: "Troll Associates", album: "Scary Spooky Stories", released: "1973", spotify: "", cover: "https://i.discogs.com/z9TChLgerVSKxtjnCLccNiXwsgFwjJCm0E0-jpxTM2Y/rs:fit/g:sm/q:40/h:300/w:300/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIwMjE1/MjItMTQyMDY3OTcw/MS0yMjQ4LmpwZWc.jpeg" },
  { artist: "Troll Associates", album: "Weird Tales of the Unknown", released: "1973", spotify: "", cover: "https://i.discogs.com/8pJw0QGRPoqs5xDrk8VW6Xd_q-UCd1fS4XYJmB2ia3U/rs:fit/g:sm/q:90/h:400/w:400/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTMxMTI1/MDYtMTM3MDk3MDQw/Mi0xOTY0LmpwZWc.jpeg" },
  { artist: "Vincent Price", album: "A Coven Of Witches' Tales", released: "1973", spotify: "" },
  { artist: "Vincent Price", album: "A Graveyard Of Ghost Tales", released: "1974", spotify: "", pick: true },
  { artist: "Vincent Price", album: "A Hornbook For Witches, Stories And Poems For Halloween", released: "1976", spotify: "", cover: "https://i.discogs.com/Q5xoTuU_epW6-KcQym8viIPr3KmoMz6SfuSbMzK0gfA/rs:fit/g:sm/q:90/h:590/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTUzMzcz/MDQtMTQ3OTI3MTk0/NS05NzYyLmpwZWc.jpeg" },
  { artist: "Vincent Price", album: "Tales Of Witches, Ghosts And Goblins", released: "1972", spotify: "", pick: true },
  { artist: "Wade Denning", album: "Famous Ghost Stories! With Scary Sounds", released: "1975", spotify: "", cover: "https://i.discogs.com/BRVATfiVy6x8O6Rb-9BTmoR479X5aPVPZBTVgduqCOk/rs:fit/g:sm/q:90/h:600/w:586/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTM0Mjk4/MTQzLTE3NTAyMDI3/NjEtNjYyNS5qcGVn.jpeg" },
  { artist: "Wade Denning", album: "Monster Mash: Sounds of Terror!", released: "1978", spotify: "", cover: "https://i.discogs.com/sZIWq_qYxz7e7p6nC5HLmjyq291Q_TEy8_9uiyqmqGM/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTgzNTg2/MTItMTQ5NDkzMTg3/Mi05MTIxLmpwZWc.jpeg" },
  { artist: "Wade Denning with Kay Lande", album: "Halloween", released: "1969", spotify: "", cover: "https://i.discogs.com/BXADt6MLjG6-GSNAkVJYPfqdGifFbV8WI7de_WfGoSQ/rs:fit/g:sm/q:90/h:596/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTIxNTUz/ODMxLTE3NzU0MTA0/NjItNzg0MS5qcGVn.jpeg" },
  { artist: "William Conrad", album: "Spirits and Spooks for Hallowe'en (Summoned Up By William Conrad)", released: "1973", spotify: "", cover: "https://i.discogs.com/0gTGWG5h5cFWc7YFIbQA9gRoPuivDV51gioeI7JJTIc/rs:fit/g:sm/q:90/h:600/w:588/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE1Njcx/MTAtMTYzNDQzMzM2/NC05NTc3LnBuZw.jpeg" },

  { artist: "", album: "", released: "", spotify: "" },

]);
