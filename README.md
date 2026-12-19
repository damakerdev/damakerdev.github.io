# damek.net

damek.net is my home on the web for all games, simulations and experiments that i build. the plan is to list each project on damek.net, be it a random pendulum simulator or a full fledged game.

## tech stack

framework: astro

the projects in the cards are loaded from `src/content/games.json`.

the website has been deployed on github pages using github actions, with cloudflare dns.

## experience

while building this project, i found out about astro's blog feature, tried tweaking with it to make it work as a game card which on click would take to the game website, but it felt a bit overkill so switched to storing game data on a json file and parsing the data to list out the cards.

also, i learned about how github pages handles cuistom domains. i renamed the website project repo to 'damakerdev.github.io' and added the damek.net custom domain to it, now github pages automatically mounts all projects to 'damek.net/reponame', this is awesome!