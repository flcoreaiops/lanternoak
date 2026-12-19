// Lantern Oak free library. One entry per story.
//
// To add a story:
//   1. Put three files in the site, named with the story's id:
//        videos/<id>.mp4        vertical video (as posted on Instagram)
//        videos/<id>-wide.mp4   16:9 version for church screens
//        images/<id>.jpg        cover: a caption-free frame grabbed from the video
//   2. Copy an entry below, change its fields, and set status to "ready".
//      Use status "soon" to show a story as coming soon without files.
//
// Fields:
//   id         file name (lowercase, hyphens)
//   title      story title
//   ref        King James scripture reference
//   testament  "Old" or "New"
//   book       Bible book, used for search
//   themes     a few words people might look for (grace, faith, forgiveness...)
//   uses       any of "Sermon opener", "Illustration", "Kids' church"
//   length     running time, e.g. "0:45"
//   style      "2D" (the cel look) or "3D" (the earlier Pixar-like look)
//   status     "ready" or "soon"

window.LIBRARY = [
  {id:"zacchaeus", title:"Zacchaeus", ref:"Luke 19:1-10", testament:"New", book:"Luke",
   themes:["Grace","Repentance","The lost are found","Generosity"],
   uses:["Sermon opener","Illustration","Kids' church"], length:"0:45", style:"2D", status:"ready"},
  {id:"wise-and-foolish-builders", title:"The Wise and Foolish Builders", ref:"Matthew 7:24-27", testament:"New", book:"Matthew",
   themes:["Obedience","Faith","Foundations"],
   uses:["Sermon opener","Illustration","Kids' church"], length:"0:45", style:"2D", status:"ready"},
  {id:"peace-be-still", title:"Peace, Be Still", ref:"Mark 4:35-41", testament:"New", book:"Mark",
   themes:["Faith","Fear","Trust"],
   uses:["Sermon opener","Illustration","Kids' church"], length:"0:45", style:"2D", status:"soon"},
  {id:"the-lost-sheep", title:"The Lost Sheep", ref:"Luke 15:3-7", testament:"New", book:"Luke",
   themes:["Grace","The lost are found"],
   uses:["Sermon opener","Illustration","Kids' church"], length:"0:45", style:"2D", status:"soon"},
  {id:"walking-on-the-water", title:"Walking on the Water", ref:"Matthew 14:22-33", testament:"New", book:"Matthew",
   themes:["Faith","Doubt","Trust"],
   uses:["Sermon opener","Illustration","Kids' church"], length:"0:45", style:"2D", status:"soon"}
];
