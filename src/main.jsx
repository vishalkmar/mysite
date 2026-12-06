
import { mountCaveIntro } from './cave/startup';

// Let the cave and its one selected avatar load before downloading the website.
// Warm the site once the guide is ready; render only when the intro permits it.
let website;
const loadWebsite = () => (website ||= import('./website'));
const introCompleted = mountCaveIntro(loadWebsite);
Promise.resolve(introCompleted).then(loadWebsite).then(module => module.renderWebsite());
