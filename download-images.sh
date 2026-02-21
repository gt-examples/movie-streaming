#!/bin/bash
set -e
cd /tmp/movie-streaming/public

# Movie 1: Crimson Horizon - Sci-Fi/Space/Asteroid
curl -sL "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=600&fit=crop" -o posters/1.jpg
curl -sL "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=1080&fit=crop" -o backdrops/1.jpg

# Movie 2: The Last Laugh - Comedy/Stage/Spotlight
curl -sL "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400&h=600&fit=crop" -o posters/2.jpg
curl -sL "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=1920&h=1080&fit=crop" -o backdrops/2.jpg

# Movie 3: Nebula Protocol - Sci-Fi/Horror/Space Station
curl -sL "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=600&fit=crop" -o posters/3.jpg
curl -sL "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&h=1080&fit=crop" -o backdrops/3.jpg

# Movie 4: Whispers in the Garden - Romance/Fantasy/Garden
curl -sL "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=600&fit=crop" -o posters/4.jpg
curl -sL "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&h=1080&fit=crop" -o backdrops/4.jpg

# Movie 5: Concrete Jungle - Comedy/NYC
curl -sL "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400&h=600&fit=crop" -o posters/5.jpg
curl -sL "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1920&h=1080&fit=crop" -o backdrops/5.jpg

# Movie 6: The Iron Verdict - Drama/Courtroom/Legal
curl -sL "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=600&fit=crop" -o posters/6.jpg
curl -sL "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&h=1080&fit=crop" -o backdrops/6.jpg

# Movie 7: Starfall - Sci-Fi/Interstellar/Space
curl -sL "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=600&fit=crop" -o posters/7.jpg
curl -sL "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&h=1080&fit=crop" -o backdrops/7.jpg

# Movie 8: Echoes of War - Documentary/War
curl -sL "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=600&fit=crop" -o posters/8.jpg
curl -sL "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1920&h=1080&fit=crop" -o backdrops/8.jpg

# Movie 9: Bake Off Madness - Comedy/Baking
curl -sL "https://images.unsplash.com/photo-1486427944544-d2c246c4df4e?w=400&h=600&fit=crop" -o posters/9.jpg
curl -sL "https://images.unsplash.com/photo-1486427944544-d2c246c4df4e?w=1920&h=1080&fit=crop" -o backdrops/9.jpg

# Movie 10: The Enchanted Kingdom - Fantasy/Magical
curl -sL "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop" -o posters/10.jpg
curl -sL "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=1080&fit=crop" -o backdrops/10.jpg

# Movie 11: Silent Witness - Thriller/Dark/Forensic
curl -sL "https://images.unsplash.com/photo-1509475826633-fed577a2c71b?w=400&h=600&fit=crop" -o posters/11.jpg
curl -sL "https://images.unsplash.com/photo-1509475826633-fed577a2c71b?w=1920&h=1080&fit=crop" -o backdrops/11.jpg

# Movie 12: Orbital Decay - Sci-Fi/Space Station
curl -sL "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop" -o posters/12.jpg
curl -sL "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&h=1080&fit=crop" -o backdrops/12.jpg

# Movie 13: Beneath the Surface - Thriller/Dark/Investigation
curl -sL "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=400&h=600&fit=crop" -o posters/13.jpg
curl -sL "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1920&h=1080&fit=crop" -o backdrops/13.jpg

# Movie 14: Letters from Lisbon - Romance/Lisbon/Bookshop
curl -sL "https://images.unsplash.com/photo-1555952494-efd681c7e3f9?w=400&h=600&fit=crop" -o posters/14.jpg
curl -sL "https://images.unsplash.com/photo-1555952494-efd681c7e3f9?w=1920&h=1080&fit=crop" -o backdrops/14.jpg

# Movie 15: Deadline Dash - Comedy/Action/City chase
curl -sL "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=600&fit=crop" -o posters/15.jpg
curl -sL "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&h=1080&fit=crop" -o backdrops/15.jpg

# Movie 16: Moonlit Serenade - Romance/Jazz/Piano
curl -sL "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&h=600&fit=crop" -o posters/16.jpg
curl -sL "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1920&h=1080&fit=crop" -o backdrops/16.jpg

# Movie 17: The Reckoning - Drama/Detective/Dark
curl -sL "https://images.unsplash.com/photo-1494548162494-384bba4ab999?w=400&h=600&fit=crop" -o posters/17.jpg
curl -sL "https://images.unsplash.com/photo-1494548162494-384bba4ab999?w=1920&h=1080&fit=crop" -o backdrops/17.jpg

# Movie 18: Phantom Signal - Sci-Fi/Radio telescope
curl -sL "https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=400&h=600&fit=crop" -o posters/18.jpg
curl -sL "https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=1920&h=1080&fit=crop" -o backdrops/18.jpg

# Movie 19: Dragon's Keep - Fantasy/Medieval/Castle
curl -sL "https://images.unsplash.com/photo-1518882602060-cec3ec7de364?w=400&h=600&fit=crop" -o posters/19.jpg
curl -sL "https://images.unsplash.com/photo-1518882602060-cec3ec7de364?w=1920&h=1080&fit=crop" -o backdrops/19.jpg

# Movie 20: Voices Unheard - Documentary/Environment
curl -sL "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop" -o posters/20.jpg
curl -sL "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop" -o backdrops/20.jpg

echo "All images downloaded!"
ls -la posters/ backdrops/
