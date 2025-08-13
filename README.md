# SportyCoding

I tried to do it within 90 minutes, I think it took me about so if I would have started with a clean project instead of using `ng new`, so maybe 10mins on that and the extra time left was to redact this README.md.

## Components

I tried to split as much as possible with components that could later on be re-used through the app. For instnace, the dropdown, the searchbar or the card. All of these should be heavily improved, not only through UI but also having more inputs like the disabled status for instance.

The dropdown component was something I already had done for my own personal project, so I just took it here and re-used it to save some time.

Then all gets called through the home component, which is NOT lazy-loaded since it's the main screen. If it was some other screen, I might have lazy-loaded it so the first screen would render faster.

## Services

In a real-world scenario, we might want to store the responses also in the browser storage. If that was the case, it would just be using LocalStorage. I decided not to do that since this way, every time the user reloads we make sure to get the latest results in case something might have changed.

## Testing

There was no time at all to add testing on top of all the requirements. If there would have been an initial project to work on with the dropdown and such, then perhaps. I could provide them after if needed.

## Use of AI

I use Cursor as my main IDE, so it's quite integrated. I mostly use it when I know I did a typo, to add testing (didn't have time here), here for instnace to add GitHub pages deployment and to convert the JSON structure returned by the API into a TS object.

## Others

For the searchbar and dropdown, I assumed that we didn't need to go again to the API since we want to cache the results, that's why we don't go back to the API service. Some loading indicators would also be missing in this scenario.

Furthermore, within that scenario, I'd also have added debouncing for the searchbar.

Given the time, I'd have also added a middle service to handle the filtering, but again I did not have the time for that.
