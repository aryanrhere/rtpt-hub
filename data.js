/* =========================================================
   RTPT FREE HUB — DATA FILE
   Edit this file to change the site.

   HOW TO ADD A LINK:
     Put a new line inside a section's links list, like this:
       { name: "Tool name", url: "https://example.com", note: "What it does.", tag: "Free" },

   HOW TO ADD A NEW MENU / SECTION:
     Copy one whole section block below and paste it at the end.
     Give it a new id, name, emoji and color.
     Colors you can use: yellow, pink, cyan, lime, orange, purple.
   ========================================================= */

const SITE = {
  title: "RTPT Free Hub",
  sections: [
    {
      id: "software",
      name: "Free Software",
      emoji: "💻",
      color: "yellow",
      links: [
        { name: "VLC Media Player", url: "https://www.videolan.org/vlc/", note: "Plays almost every video and audio file.", tag: "Open Source" },
        { name: "GIMP", url: "https://www.gimp.org/", note: "Free image editor. Good for photo and art work.", tag: "Open Source" },
        { name: "LibreOffice", url: "https://www.libreoffice.org/", note: "Free office suite for documents, sheets and slides.", tag: "Open Source" },
        { name: "Blender", url: "https://www.blender.org/", note: "3D modeling, animation and video editing.", tag: "Open Source" },
        { name: "OBS Studio", url: "https://obsproject.com/", note: "Record your screen and live stream for free.", tag: "Open Source" },
        { name: "Krita", url: "https://krita.org/", note: "Free painting program made for artists.", tag: "Open Source" },
        { name: "Audacity", url: "https://www.audacityteam.org/", note: "Free audio recorder and editor.", tag: "Open Source" },
        { name: "7-Zip", url: "https://www.7-zip.org/", note: "Open and make zip and 7z files.", tag: "Free" }
      ]
    },
    {
      id: "games",
      name: "Free Games",
      emoji: "🎮",
      color: "pink",
      links: [
        { name: "Anker Games", url: "https://ankergames.net/", note: "Free original games with no privacy fear.", tag: "Free" },
        { name: "Steam Games", url: "https://steamrip.com/", note: "All Steam games free here.", tag: "Free" },
        { name: "Fitgirl Repack", url: "https://fitgirl-repacks.site/popular-repacks-of-the-year/", note: "Most old & trusted website to download free games.", tag: "Free" },
        { name: "Game Drive", url: "https://gamedrive.org/", note: "All new games are here.", tag: "Free" },
        { name: "Game 4 PC", url: "https://games4pc.net/", note: "Explore here not latest but new games are availabel for free.", tag: "Free" }, 
        { name: "itch.io Free Games", url: "https://itch.io/games/free", note: "Indie games from small creators. Many are free.", tag: "Free" },
        { name: "GOG Free Games", url: "https://www.gog.com/en/games?priceRange=0,0", note: "Free full games with no DRM.", tag: "Free" },
        { name: "0 A.D.", url: "https://play0ad.com/", note: "Free open source real-time strategy game.", tag: "Open Source" },
        { name: "SuperTuxKart", url: "https://supertuxkart.net/", note: "Free fun kart racing game.", tag: "Open Source" },
        { name: "OpenRA", url: "https://www.openra.net/", note: "Free modern engine for old Command & Conquer games.", tag: "Open Source" },
        { name: "Pokémon Showdown", url: "https://pokemonshowdown.com/", note: "Free online Pokémon battles in the browser.", tag: "Free" }
      ]
    },
    {
      id: "tools",
      name: "Free Tools",
      emoji: "🧰",
      color: "cyan",
      links: [
        { name: "Photopea", url: "https://www.photopea.com/", note: "Photoshop-like editor that runs in your browser.", tag: "Free" },
        { name: "Excalidraw", url: "https://excalidraw.com/", note: "Draw diagrams and sketches with a hand-drawn look.", tag: "Free" },
        { name: "diagrams.net", url: "https://app.diagrams.net/", note: "Flowcharts and diagrams in the browser.", tag: "Free" },
        { name: "Coolors", url: "https://coolors.co/", note: "Make color palettes fast.", tag: "Free" },
        { name: "TinyPNG", url: "https://tinypng.com/", note: "Shrink PNG and JPG image size.", tag: "Free" },
        { name: "Unsplash", url: "https://unsplash.com/", note: "Free high quality photos for your projects.", tag: "Free" },
        { name: "Pexels", url: "https://www.pexels.com/", note: "Free photos and videos.", tag: "Free" },
        { name: "Google Fonts", url: "https://fonts.google.com/", note: "Free fonts for websites and design.", tag: "Free" }
      ]
    },
    {
      id: "cloud-gaming",
      name: "Free Cloud Gaming",
      emoji: "☁️",
      color: "lime",
      links: [
        { name: "GeForce NOW", url: "https://www.nvidia.com/en-us/geforce-now/", note: "Cloud gaming with a free tier. Stream games you own.", tag: "Free Tier" },
        { name: "Xbox Cloud Gaming", url: "https://www.xbox.com/en-US/play", note: "Play games in the cloud. Some free games need only an account.", tag: "Free" },
        { name: "now.gg", url: "https://now.gg/", note: "Play mobile games in the cloud from any device.", tag: "Free" },
        { name: "CrazyGames", url: "https://www.crazygames.com/", note: "Free browser games. No download.", tag: "Free" },
        { name: "Poki", url: "https://poki.com/", note: "Free online games that run in the browser.", tag: "Free" }
      ]
    }
  ]
};
