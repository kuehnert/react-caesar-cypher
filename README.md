# Caesar Cypher

A small React app that encrypts text with a Caesar cipher and compares its letter
frequencies with those of German, which helps to crack an unknown shift.

Live: <https://kuehnert.github.io/react-caesar-cypher/>

## Development

Needs Node.js 22.12 or newer.

- `npm install` installs the dependencies
- `npm start` runs the development server
- `npm test` runs the tests
- `npm run lint` checks the code
- `npm run build` builds the site into `build/`

## Deployment

Every push to `master` is built by GitHub Actions and published to the `gh-pages` branch,
which GitHub Pages serves.
