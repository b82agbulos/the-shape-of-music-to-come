/* Metal › Death Metal / Grindcore
   -------------------------------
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

  { artist: "Agoraphobic Nosebleed", album: "Altered States of America", released: "2003", spotify: "" },
  { artist: "Amon Amarth", album: "Once Sent from the Golden Hall", released: "1998", spotify: "" },
  { artist: "Arch Enemy", album: "Burning Bridges", released: "1999", spotify: "" },
  { artist: "At the Gates", album: "Slaughter of the Soul", released: "1995", spotify: "" },
  { artist: "At The Gates", album: "Terminal Spirit Disease", released: "1994", spotify: "" },
  { artist: "Atheist", album: "Unquestionable Presence", released: "1991", spotify: "" },
  { artist: "Blood Red Throne", album: "Brutalitarian Regime", released: "2011", spotify: "" },
  { artist: "Bolt Thrower", album: "Realm of Chaos", released: "1989", spotify: "" },
  { artist: "Brutal Truth", album: "Need to Control", released: "1994", spotify: "" },
  { artist: "Brutal Truth", album: "Sounds of the Animal Kingdom", released: "1997", spotify: "" },
  { artist: "Cannibal Corpse", album: "Butchered at Birth", released: "1991", spotify: "" },
  { artist: "Cannibal Corpse", album: "The Bleeding", released: "1994", spotify: "" },
  { artist: "Cannibal Corpse", album: "Tomb of the Mutilated", released: "1992", spotify: "" },
  { artist: "Carcass", album: "Heartwork", released: "1993", spotify: "", pick: true },
  { artist: "Carcass", album: "Necroticism – Descanting the Insalubrious", released: "1991", spotify: "" },
  { artist: "Carcass", album: "Reek of Putrefaction", released: "1988", spotify: "" },
  { artist: "Carcass", album: "Symphonies of Sickness", released: "1989", spotify: "" },
  { artist: "Children of Bodom", album: "Hate Crew Deathroll", released: "2003", spotify: "" },
  { artist: "Cryptopsy", album: "None So Vile", released: "1996", spotify: "" },
  { artist: "Dark Tranquillity", album: "The Gallery", released: "1995", spotify: "" },
  { artist: "Death", album: "Human", released: "1991", spotify: "" },
  { artist: "Death", album: "Scream Bloody Gore", released: "1987", spotify: "" },
  { artist: "Death", album: "Symbolic", released: "1995", spotify: "", pick: true },
  { artist: "Deicide", album: "Deicide", released: "1990", spotify: "" },
  { artist: "Dethklok", album: "Dethalbum II", released: "2009", spotify: "" },
  { artist: "Dethklok", album: "The Dethalbum", released: "2007", spotify: "" },
  { artist: "Discordance Axis", album: "The Inalienable Dreamless", released: "2000", spotify: "" },
  { artist: "Dismember", album: "Like an Ever Flowing Stream", released: "1991", spotify: "" },
  { artist: "Disrupt", album: "Unrest", released: "1994", spotify: "" },
  { artist: "Edge of Sanity", album: "Crimson", released: "1996", spotify: "" },
  { artist: "Edge of Sanity", album: "Purgatory Afterglow", released: "1994", spotify: "" },
  { artist: "Entombed", album: "Left Hand Path", released: "1990", spotify: "" },
  { artist: "Entombed", album: "Uprising", released: "2000", spotify: "" },
  { artist: "Exhumed", album: "Gore Metal", released: "1998", spotify: "" },
  { artist: "Exhumed", album: "Slaughtercult", released: "2000", spotify: "" },
  { artist: "General Surgery", album: "Left Hand Pathology", released: "2006", spotify: "" },
  { artist: "God Dethroned", album: "The Grand Grimoire", released: "1997", spotify: "", link: "https://drive.google.com/drive/folders/1b8xWP7CkHpREckMbkHc1YgfhxlHA_1dp?usp=drive_link", cover: "https://images.genius.com/ac256add7e3eff5bc66a9ba07a1a8d26.591x591x1.jpg" },
  { artist: "Gojira", album: "The Way of All Flesh", released: "2008", spotify: "" },
  { artist: "Gorguts", album: "Obscura", released: "1998", spotify: "" },
  { artist: "Grave", album: "Burial Ground", released: "2010", spotify: "" },
  { artist: "Hypocrisy", album: "Virus", released: "2005", spotify: "" },
  { artist: "Immolation", album: "Close to a World Below", released: "2000", spotify: "" },
  { artist: "Impetigo", album: "Horror of the Zombies", released: "1992", spotify: "" },
  { artist: "In Flames", album: "The Jester Race", released: "1996", spotify: "" },
  { artist: "Incantation", album: "Onward to Golgotha", released: "1992", spotify: "" },
  { artist: "Into Eternity", album: "Buried in Oblivion", released: "2004", spotify: "" },
  { artist: "Morbid Angel", album: "Altars of Madness", released: "1989", spotify: "", pick: true },
  { artist: "Morbid Angel", album: "Blessed Are the Sick", released: "1991", spotify: "" },
  { artist: "Morbid Angel", album: "Covenant", released: "1993", spotify: "" },
  { artist: "Murder Squad", album: "Unsane, Insane and Mentally Deranged", released: "2001", spotify: "" },
  { artist: "Nails", album: "You Will Never Be One of Us", released: "2016", spotify: "" },
  { artist: "Napalm Death", album: "From Enslavement to Obliteration", released: "1988", spotify: "" },
  { artist: "Napalm Death", album: "Harmony Corruption", released: "1990", spotify: "" },
  { artist: "Napalm Death", album: "Mentally Murdered", released: "1989", spotify: "" },
  { artist: "Napalm Death", album: "Scum", released: "1987", spotify: "" },
  { artist: "Nasum", album: "Human 2.0", released: "2000", spotify: "" },
  { artist: "Necrophagia", album: "Cannibal Holocaust", released: "2001", spotify: "" },
  { artist: "Necrophagia", album: "Goblins Be Thine", released: "2004", spotify: "" },
  { artist: "Necrophagia", album: "Season of the Dead", released: "1987", spotify: "" },
  { artist: "Nile", album: "Annihilation of the Wicked", released: "2005", spotify: "" },
  { artist: "Nirvana 2002", album: "Recordings 89-91", released: "2009", spotify: "", link: "https://drive.google.com/drive/folders/1NOib2a6zY956WRXbbZL_zAdgYeZKknVM?usp=drive_link", cover: "https://images.genius.com/16384cf5d120182edfb399ea5332721d.925x925x1.jpg" },
  { artist: "Obituary", album: "Cause of Death", released: "1990", spotify: "" },
  { artist: "Obituary", album: "The End Complete", released: "1992", spotify: "" },
  { artist: "Opeth", album: "Blackwater Park", released: "2001", spotify: "" },
  { artist: "Opeth", album: "My Arms, Your Hearse", released: "1998", spotify: "" },
  { artist: "Pig Destroyer", album: "Phantom Limb", released: "2007", spotify: "" },
  { artist: "Pig Destroyer", album: "Prowler in the Yard", released: "2001", spotify: "" },
  { artist: "Pig Destroyer", album: "Terrifyer", released: "2004", spotify: "" },
  { artist: "Possessed", album: "Seven Churches", released: "1985", spotify: "" },
  { artist: "Pungent Stench", album: "Ampeauty", released: "2004", spotify: "" },
  { artist: "Repulsion", album: "Horrified", released: "1989", spotify: "" },
  { artist: "Scar Symmetry", album: "Pitch Black Progress", released: "2006", spotify: "" },
  { artist: "Six Feet Under", album: "Graveyard Classics", released: "2000", spotify: "" },
  { artist: "Soilwork", album: "Natural Born Chaos", released: "2002", spotify: "" },
  { artist: "Suffocation", album: "Effigy of the Forgotten", released: "1991", spotify: "" },
  { artist: "Terrorizer", album: "World Downfall", released: "1989", spotify: "" },
  { artist: "The Rotted", album: "Ad Nauseam", released: "2012", spotify: "" },
  { artist: "Tribulation", album: "The Formulas of Death", released: "2013", spotify: "" },

  { artist: "", album: "", released: "", spotify: "" },

]);
