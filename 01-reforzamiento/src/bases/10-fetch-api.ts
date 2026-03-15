import type { GiphyRandomResponse } from './data/giphy.response';

const API_KEY = 'uZUfzcU85OrTlaUyqGUEwvv13BPGq9yv';

const myRequest = fetch(
  `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`,
);

const createImageInsideDome = (url: string) => {
  const imgElement = document.createElement('img');
  imgElement.src = url;

  document.body.append(imgElement);
};

myRequest
  .then((response) => response.json())
  .then(({ data }: GiphyRandomResponse) => {
    const imageURL = data.images.original.url;
    createImageInsideDome(imageURL);
  })
  .catch((err) => console.warn(err));
