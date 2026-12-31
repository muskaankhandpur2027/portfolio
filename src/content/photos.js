/* Photo manifest. To add a photo: drop the file into photos/ and put its path in src.
   To put photos inside a mirror picture's album, list their ids in its more:[].
   An empty src shows the "photo coming soon" frame. */
window.PHOTOS = [
  {id:"portrait",     section:"hero",     src:"photos/portrait.jpg",     alt:"Portrait of Muskaan Khandpur"},
  {id:"theatre",      section:"meet",     src:"photos/theatre.jpg",      alt:"Street theatre performance with a live audience gathered around", cap:"mid-performance", more:["play-green","play-cape","play-chorus","play-ribbons"]},
  {id:"theatre-team", section:"meet",     src:"photos/theatre-team.jpg", alt:"The theatre team posing together after a performance", cap:"the whole cast", more:["trophy-vips","trophy-script"]},
  {id:"ukulele",      section:"meet",     src:"photos/ukulele.jpg",      alt:"Muskaan playing a ukulele on a lawn", cap:"four chords, no Excel", more:["ukulele-play"]},
  {id:"play-green", section:"album", src:"photos/play-green.jpg", alt:"Street play in green kurtas, performed to a seated crowd", cap:"playing to the crowd"},
  {id:"play-cape", section:"album", src:"photos/play-cape.jpg", alt:"A performer in a black cape mid-scene, with the chorus and musicians behind", cap:"mid-scene"},
  {id:"play-chorus", section:"album", src:"photos/play-chorus.jpg", alt:"The chorus in green kurtas, seated around a harmonium and a dholak", cap:"the chorus"},
  {id:"play-ribbons", section:"album", src:"photos/play-ribbons.jpg", alt:"Street play on a campus ground under coloured ribbons", cap:"on a campus ground"},
  {id:"trophy-vips", section:"album", src:"photos/trophy-vips.jpg", alt:"Winner’s trophy, VIPS 1st National Nukkad Natak Competition, 2020", cap:"winner, VIPS Nukkad Natak"},
  {id:"trophy-script", section:"album", src:"photos/trophy-script.jpg", alt:"Best Script trophy for nukkad natak, Prisma 2K20", cap:"Best Script, SRM University"},
  {id:"ukulele-play", section:"album", src:"photos/ukulele-play.jpg", alt:"Muskaan playing a ukulele on a lawn", cap:"still four chords"},
  {id:"growth-audit", section:"interval", src:"photos/growth-audit.jpg", alt:"Growth Audit AI home page: Find out why your website isn't converting", cap:"Growth Audit AI"},
  {id:"tbc-stall",    section:"interval", src:"photos/stall.jpg",        alt:"The Treasure Box Club team at their pop-up stall at DLF CyberHub"},
  {id:"thoda-sarees", section:"interval", src:"photos/thoda-sarees.webp", alt:"Two models wearing original-print Thoda Extra sarees, one cream and pink, one black and red"},
  {id:"act-1",     section:"acts",     src:"", alt:"Muskaan at KPMG"},
  {id:"act-2",     section:"acts",     src:"", alt:"Muskaan running a corporate event"},
  {id:"act-3",     section:"acts",     src:"", alt:"Muskaan at Zomato"},
  {id:"act-4",     section:"acts",     src:"", alt:"Muskaan at District"},
  {id:"tr-steal",  section:"trailers", src:"", alt:"Steal of the Week campaign"},
  {id:"tr-date",   section:"trailers", src:"", alt:"Date-night bundle creative"},
  {id:"tr-new",    section:"trailers", src:"", alt:"New-customer campaign creative"},
  {id:"tr-tbc",    section:"trailers", src:"photos/stall.jpg", alt:"Treasure Box Club pop-up stall"},
  {id:"tr-thoda",  section:"trailers", src:"", alt:"Thoda Extra launch post"},
  {id:"tr-thread", section:"trailers", src:"", alt:"Case competition presentation"}
];
